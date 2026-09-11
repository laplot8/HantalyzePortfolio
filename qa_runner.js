const puppeteer = require('./node_modules/puppeteer-core');
const fs = require('fs');
const path = require('path');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const BASE_URL = 'http://localhost:3000';
const ARTIFACT_DIR = 'C:\\Users\\IT\\.gemini\\antigravity-ide\\brain\\64377529-b73b-4ec0-97d4-1a268c2c8303';
const SCREENSHOT_DIR = path.join(ARTIFACT_DIR, 'qa_screenshots');

if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

const routes = [
  '/',
  '/services',
  '/services/web-development',
  '/services/mobile-app-development',
  '/services/custom-software',
  '/services/ai-automation',
  '/services/digital-marketing',
  '/work',
  '/work/custom-erp',
  '/process',
  '/about',
  '/contact',
  '/contact?service=web-development',
  '/contact?service=invalid-service',
  '/privacy',
  '/terms',
  '/this-page-does-not-exist'
];

const viewports = [
  { name: '320px', width: 320, height: 700 },
  { name: '375px', width: 375, height: 812 },
  { name: '390px', width: 390, height: 844 },
  { name: '430px', width: 430, height: 932 },
  { name: '768px', width: 768, height: 1024 },
  { name: '1024px', width: 1024, height: 768 },
  { name: '1280px', width: 1280, height: 800 },
  { name: '1440px', width: 1440, height: 900 },
  { name: '1920px', width: 1920, height: 1080 }
];

async function runQA() {
  console.log('=== STARTING COMPLETE BROWSER QA SESSION ===');
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();

  const consoleLogs = [];
  const consoleErrors = [];
  const networkErrors = [];

  page.on('console', msg => {
    const text = msg.text();
    const type = msg.type();
    consoleLogs.push({ type, text });
    if (type === 'error') {
      consoleErrors.push(text);
    }
  });

  page.on('response', response => {
    if (response.status() >= 400 && response.status() !== 404) {
      networkErrors.push({ url: response.url(), status: response.status() });
    }
  });

  const auditReport = {
    serverStatus: 'Online (http://localhost:3000)',
    browserUsed: 'Google Chrome 140+ (Headless via Puppeteer-Core)',
    viewportsTested: viewports.map(v => v.name),
    routes: {},
    mobileNavigation: {},
    contactFormQA: {},
    faqQA: {},
    workFilterQA: {},
    whatsappQA: [],
    lightThemeQA: {},
    consoleErrors: [],
    networkErrors: [],
    horizontalOverflowPages: [],
    unsupportedClaimsFound: []
  };

  // 1. Visit each route at Desktop Viewport (1280px)
  await page.setViewport({ width: 1280, height: 800 });

  for (const route of routes) {
    const url = `${BASE_URL}${route}`;
    console.log(`\n--- Testing Route: ${route} ---`);

    try {
      const response = await page.goto(url, { waitUntil: 'networkidle0', timeout: 15000 });
      const status = response ? response.status() : 500;
      const title = await page.title();

      // Check horizontal scroll / overflow
      const hasHorizontalScroll = await page.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth;
      });

      if (hasHorizontalScroll) {
        auditReport.horizontalOverflowPages.push(route);
      }

      // Check page text for unsupported claims
      const pageText = await page.evaluate(() => document.body.innerText);
      const unsupportedPatterns = [
        'world-class',
        'industry-leading',
        'guaranteed results',
        '100% success',
        'hundreds of clients',
        'best software house'
      ];
      for (const pattern of unsupportedPatterns) {
        if (new RegExp(`\\b${pattern}\\b`, 'i').test(pageText)) {
          auditReport.unsupportedClaimsFound.push({ route, claim: pattern });
        }
      }

      // Inspect WhatsApp links
      const waLinks = await page.evaluate(() => {
        return Array.from(document.querySelectorAll('a[href*="wa.me"], a[href*="whatsapp"]')).map(a => ({
          text: a.innerText.trim(),
          href: a.getAttribute('href')
        }));
      });

      if (waLinks.length > 0) {
        auditReport.whatsappQA.push(...waLinks.map(l => ({ route, ...l })));
      }

      const safeName = route === '/' ? 'home' : route.replace(/[^a-zA-Z0-9]/g, '_');
      const shotPath = path.join(SCREENSHOT_DIR, `${safeName}_1280px.png`);
      await page.screenshot({ path: shotPath, fullPage: true });

      auditReport.routes[route] = {
        status,
        title,
        hasHorizontalScroll,
        waLinksCount: waLinks.length,
        screenshot: `${safeName}_1280px.png`
      };

    } catch (e) {
      console.error(`Failed loading ${route}:`, e.message);
      auditReport.routes[route] = { status: 'FAILED', error: e.message };
    }
  }

  // 2. Test Mobile Navigation & Multi-viewport layout
  console.log('\n--- Testing Viewports & Mobile Menu ---');
  for (const vp of viewports) {
    await page.setViewport({ width: vp.width, height: vp.height });
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle0' });

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    if (overflow && !auditReport.horizontalOverflowPages.includes(`home_${vp.name}`)) {
      auditReport.horizontalOverflowPages.push(`home_${vp.name}`);
    }

    if (vp.width === 375) {
      const shotPath = path.join(SCREENSHOT_DIR, `home_${vp.name}.png`);
      await page.screenshot({ path: shotPath, fullPage: false });

      // Click Hamburger Menu
      const menuBtn = await page.$('button[aria-label*="menu"], button[aria-label*="Menu"], header button');
      if (menuBtn) {
        await menuBtn.click();
        await page.evaluate(() => new Promise(r => setTimeout(r, 400)));

        const isMenuOpen = await page.evaluate(() => {
          const dialogOrNav = document.querySelector('header nav, [role="dialog"], header div[class*="fixed"]');
          return !!dialogOrNav && dialogOrNav.offsetHeight > 100;
        });

        const menuShotPath = path.join(SCREENSHOT_DIR, `mobile_menu_open_375px.png`);
        await page.screenshot({ path: menuShotPath });

        // Test Escape Key
        await page.keyboard.press('Escape');
        await page.evaluate(() => new Promise(r => setTimeout(r, 400)));

        const isClosedAfterEsc = await page.evaluate(() => {
          const dialogOrNav = document.querySelector('header nav, [role="dialog"], header div[class*="fixed"]');
          return !dialogOrNav || dialogOrNav.offsetHeight <= 100;
        });

        auditReport.mobileNavigation = {
          buttonFound: true,
          opens: isMenuOpen,
          closesOnEsc: isClosedAfterEsc
        };
      } else {
        auditReport.mobileNavigation = { buttonFound: false };
      }
    }
  }

  // 3. Contact Form In-Depth Testing
  console.log('\n--- Testing Contact Form Interactions ---');
  await page.setViewport({ width: 1280, height: 800 });

  // Test Pre-selection via Query Param ?service=web-development
  await page.goto(`${BASE_URL}/contact?service=web-development`, { waitUntil: 'networkidle0' });

  const preselectedWebDev = await page.evaluate(() => {
    const activeBtn = Array.from(document.querySelectorAll('button')).find(b =>
      b.textContent.includes('Web Development') &&
      (b.className.includes('bg-') || b.getAttribute('aria-pressed') === 'true' || b.getAttribute('data-state') === 'active')
    );
    const selectEl = document.querySelector('select[name="service"]');
    return activeBtn ? activeBtn.textContent.trim() : (selectEl ? selectEl.value : null);
  });

  // Test Invalid Query Param ?service=invalid-service
  await page.goto(`${BASE_URL}/contact?service=invalid-service`, { waitUntil: 'networkidle0' });
  const preselectedInvalid = await page.evaluate(() => {
    const activeBtn = Array.from(document.querySelectorAll('button')).find(b =>
      (b.className.includes('bg-primary') || b.className.includes('bg-brand') || b.getAttribute('aria-pressed') === 'true')
    );
    return activeBtn ? activeBtn.textContent.trim() : null;
  });

  // Test Form Submission Validation
  await page.goto(`${BASE_URL}/contact`, { waitUntil: 'networkidle0' });
  const submitBtn = await page.$('form button[type="submit"]');

  let emptyFormErrors = [];
  if (submitBtn) {
    await submitBtn.click();
    await page.evaluate(() => new Promise(r => setTimeout(r, 500)));

    emptyFormErrors = await page.evaluate(() => {
      const msgs = Array.from(document.querySelectorAll('.text-red-500, .text-red-600, .text-destructive, [role="alert"]'));
      return msgs.map(m => m.innerText.trim());
    });
  }

  auditReport.contactFormQA = {
    preselectionWebDev: preselectedWebDev,
    preselectionInvalidFallback: preselectedInvalid,
    emptySubmitErrors: emptyFormErrors
  };

  // 4. Test FAQ Accordions
  console.log('\n--- Testing FAQ Accordions ---');
  await page.goto(`${BASE_URL}/services/web-development`, { waitUntil: 'networkidle0' });
  const faqToggleResult = await page.evaluate(async () => {
    const buttons = Array.from(document.querySelectorAll('button')).filter(b => b.textContent.includes('?'));
    if (buttons.length === 0) return { count: 0, toggled: false };

    const firstBtn = buttons[0];
    const initialHeight = document.body.scrollHeight;
    firstBtn.click();
    await new Promise(r => setTimeout(r, 300));
    const newHeight = document.body.scrollHeight;
    return { count: buttons.length, toggled: true, heightChanged: newHeight !== initialHeight };
  });
  auditReport.faqQA = faqToggleResult;

  // 5. Test Work Category Filters
  console.log('\n--- Testing Work Category Filters ---');
  await page.goto(`${BASE_URL}/work`, { waitUntil: 'networkidle0' });
  const workFilters = await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button')).map(b => b.innerText.trim());
    return btns.filter(t => ['All', 'Web', 'Mobile', 'Custom Software', 'AI & Automation', 'Digital Marketing'].some(k => t.includes(k)));
  });
  auditReport.workFilterQA = { categoryButtons: workFilters };

  auditReport.consoleErrors = consoleErrors;
  auditReport.networkErrors = networkErrors;

  fs.writeFileSync(
    path.join(ARTIFACT_DIR, 'qa_report.json'),
    JSON.stringify(auditReport, null, 2)
  );

  await browser.close();
  console.log('\n=== COMPLETE BROWSER QA SESSION FINISHED ===');
}

runQA().catch(err => {
  console.error('Fatal error in QA script:', err);
  process.exit(1);
});
