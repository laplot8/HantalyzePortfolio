"use client";

import React from "react";
import {
  Monitor,
  Smartphone,
  Bot,
  Database,
  CheckCircle2,
  AlertCircle,
  WifiOff,
  Sparkles,
  Layers,
  MapPin,
  Camera,
  ArrowUpRight,
  ShieldCheck,
  KeyRound,
  Truck,
  Crosshair,
} from "lucide-react";

interface ProjectMockupProps {
  slug: string;
  variant?: "card" | "detailed";
  caption?: string;
  figureIdx?: number;
}

export function ProjectMockup({
  slug,
  variant = "card",
  caption,
  figureIdx = 1,
}: ProjectMockupProps) {
  // ERP Case Study
  if (slug === "custom-erp-automation") {
    // Figure 2: Role-Based Access & Order Dispatch View
    if (figureIdx === 2) {
      return (
        <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950 text-white font-sans shadow-lg">
          {/* Browser Top Chrome */}
          <div className="bg-slate-900/90 px-3 py-2 border-b border-slate-800 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
              </div>
              <span className="text-[11px] font-mono text-slate-400 truncate max-w-[160px] sm:max-w-none">
                erp.internal.hantalyze.com/rbac-dispatch
              </span>
            </div>
            <span className="text-[10px] font-mono bg-blue-950 text-cyan-300 px-1.5 py-0.5 rounded border border-blue-800/60">
              RBAC Guarded
            </span>
          </div>

          <div className="p-3 sm:p-4 space-y-3">
            {/* Permission Roles Matrix */}
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="bg-slate-900/80 p-2 rounded-lg border border-slate-800">
                <span className="text-[10px] font-mono text-cyan-400 block">Superadmin</span>
                <span className="font-bold text-slate-200 text-xs">Full Schema & Ledger</span>
              </div>
              <div className="bg-slate-900/80 p-2 rounded-lg border border-slate-800">
                <span className="text-[10px] font-mono text-emerald-400 block">Warehouse Mgr</span>
                <span className="font-bold text-slate-200 text-xs">Dispatch & Reorders</span>
              </div>
              <div className="bg-slate-900/80 p-2 rounded-lg border border-slate-800">
                <span className="text-[10px] font-mono text-amber-400 block">Operator</span>
                <span className="font-bold text-slate-200 text-xs">Scan & Count Only</span>
              </div>
            </div>

            {/* Live Dispatch Stream */}
            <div className="rounded-lg bg-slate-900/60 border border-slate-800/80 overflow-hidden text-[11px]">
              <div className="px-2.5 py-1.5 bg-slate-900 border-b border-slate-800/80 flex justify-between text-slate-400 font-mono text-[10px]">
                <span>Dispatch ID</span>
                <span>Destination</span>
                <span>Assigned Lead</span>
                <span>Status</span>
              </div>
              <div className="divide-y divide-slate-800/60 font-mono">
                <div className="px-2.5 py-1.5 flex justify-between items-center text-slate-300">
                  <span className="text-cyan-300 font-semibold">#DSP-0941</span>
                  <span className="text-slate-400 text-[10px]">Gujranwala Industrial Hub</span>
                  <span className="text-slate-300">T. Mansoor</span>
                  <span className="text-[10px] text-emerald-400 font-sans font-semibold bg-emerald-950/80 px-1.5 py-0.2 rounded">
                    Dispatched
                  </span>
                </div>
                <div className="px-2.5 py-1.5 flex justify-between items-center text-slate-300">
                  <span className="text-cyan-300 font-semibold">#DSP-0942</span>
                  <span className="text-slate-400 text-[10px]">Sialkot Export Complex</span>
                  <span className="text-slate-300">R. Akhtar</span>
                  <span className="text-[10px] text-cyan-300 font-sans font-semibold bg-blue-950/80 px-1.5 py-0.2 rounded">
                    In Transit
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pt-1">
              <span className="flex items-center gap-1">
                <KeyRound className="w-3 h-3 text-cyan-400" />
                Session: JWT Signed (RS256)
              </span>
              <span className="text-emerald-400">Zero Unauthenticated Access</span>
            </div>
          </div>
        </div>
      );
    }

    // Figure 1 (Default): Dashboard Overview & Inventory Tracking
    return (
      <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950 text-white font-sans shadow-lg">
        {/* Browser Top Chrome */}
        <div className="bg-slate-900/90 px-3 py-2 border-b border-slate-800 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            </div>
            <span className="text-[11px] font-mono text-slate-400 truncate max-w-[140px] sm:max-w-none">
              erp.internal.hantalyze.com/inventory
            </span>
          </div>
          <span className="text-[10px] font-mono bg-emerald-950 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-800/60">
            ACID Sync
          </span>
        </div>

        {/* Dashboard Inner Canvas */}
        <div className="p-3 sm:p-4 space-y-3">
          {/* Quick Stats Bar */}
          <div className="grid grid-cols-3 gap-2 text-center text-xs">
            <div className="bg-slate-900/80 p-2 rounded-lg border border-slate-800">
              <span className="text-[10px] font-mono text-slate-400 block">Total Stock</span>
              <span className="font-bold text-slate-100 font-mono text-xs sm:text-sm">48,200 SKUs</span>
            </div>
            <div className="bg-slate-900/80 p-2 rounded-lg border border-slate-800">
              <span className="text-[10px] font-mono text-slate-400 block">Dispatches</span>
              <span className="font-bold text-cyan-300 font-mono text-xs sm:text-sm">184 Today</span>
            </div>
            <div className="bg-slate-900/80 p-2 rounded-lg border border-slate-800">
              <span className="text-[10px] font-mono text-slate-400 block">DB Latency</span>
              <span className="font-bold text-emerald-400 font-mono text-xs sm:text-sm">11.4ms</span>
            </div>
          </div>

          {/* Micro Data Table */}
          <div className="rounded-lg bg-slate-900/60 border border-slate-800/80 overflow-hidden text-[11px]">
            <div className="px-2.5 py-1.5 bg-slate-900 border-b border-slate-800/80 flex justify-between text-slate-400 font-mono text-[10px]">
              <span>SKU / Item</span>
              <span>Warehouse</span>
              <span>Units</span>
              <span>Status</span>
            </div>
            <div className="divide-y divide-slate-800/60 font-mono">
              <div className="px-2.5 py-1.5 flex justify-between items-center text-slate-300">
                <span className="text-white font-semibold">SKU-WH402</span>
                <span className="text-slate-400 text-[10px]">North Hub</span>
                <span>1,420</span>
                <span className="text-[10px] text-emerald-400 font-sans font-semibold bg-emerald-950/80 px-1.5 py-0.2 rounded">
                  In Stock
                </span>
              </div>
              <div className="px-2.5 py-1.5 flex justify-between items-center text-slate-300">
                <span className="text-white font-semibold">SKU-PK019</span>
                <span className="text-slate-400 text-[10px]">Central Hub</span>
                <span>38</span>
                <span className="text-[10px] text-amber-400 font-sans font-semibold bg-amber-950/80 px-1.5 py-0.2 rounded">
                  Reorder
                </span>
              </div>
              {variant === "detailed" && (
                <div className="px-2.5 py-1.5 flex justify-between items-center text-slate-300">
                  <span className="text-white font-semibold">SKU-LG881</span>
                  <span className="text-slate-400 text-[10px]">South Facility</span>
                  <span>890</span>
                  <span className="text-[10px] text-emerald-400 font-sans font-semibold bg-emerald-950/80 px-1.5 py-0.2 rounded">
                    In Stock
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Footer Bar */}
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pt-1">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-cyan-400" />
              RBAC Verified: Warehouse Admin
            </span>
            <span className="text-emerald-400">PostgreSQL Serializable</span>
          </div>
        </div>
      </div>
    );
  }

  // Mobile App Case Study
  if (slug === "cross-platform-field-app") {
    // Figure 2: Geotagged Photo Capture Interface
    if (figureIdx === 2) {
      return (
        <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950 text-white font-sans shadow-lg">
          <div className="bg-slate-900/90 px-3 py-2 border-b border-slate-800 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <Camera className="w-3.5 h-3.5 text-cyan-400" />
              <span className="text-[11px] font-mono text-slate-300">
                Inspection Viewfinder & Geotag Engine
              </span>
            </div>
            <span className="text-[10px] font-mono bg-emerald-950/90 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-800/50">
              GPS Locked
            </span>
          </div>

          <div className="p-3 sm:p-4 space-y-3">
            {/* Viewfinder Mockup Box */}
            <div className="relative rounded-lg bg-slate-900 border border-slate-800 p-4 h-36 flex flex-col justify-between overflow-hidden">
              {/* Camera Crosshair */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40">
                <Crosshair className="w-16 h-16 text-cyan-400" />
              </div>

              {/* Top Viewfinder Bar */}
              <div className="relative z-10 flex justify-between text-[10px] font-mono text-slate-400">
                <span>SENSOR: 48MP F/1.8</span>
                <span>ISO 100 &bull; 1/250s</span>
              </div>

              {/* Bottom EXIF & Geotag Overlay */}
              <div className="relative z-10 bg-black/80 rounded p-2 border border-slate-800 text-[10px] font-mono space-y-0.5">
                <div className="flex justify-between text-cyan-300 font-semibold">
                  <span>LAT: 32.1877&deg; N</span>
                  <span>LNG: 74.1945&deg; E</span>
                </div>
                <div className="flex justify-between text-slate-400 text-[9px]">
                  <span>Site: Gujranwala Industrial Unit 4B</span>
                  <span>EXIF Watermark Verified</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pt-0.5">
              <span>Local Encryption: AES-256</span>
              <span className="text-cyan-400">Queued for Cloud Sync</span>
            </div>
          </div>
        </div>
      );
    }

    // Figure 1: Mobile Inspection Checklist & Offline Sync
    return (
      <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950 text-white font-sans shadow-lg">
        {/* Mobile Device Header Bar */}
        <div className="bg-slate-900/90 px-3 py-2 border-b border-slate-800 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <Smartphone className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-[11px] font-mono text-slate-300">
              Field Inspector &bull; iOS/Android
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] font-mono bg-amber-950/90 text-amber-300 px-1.5 py-0.5 rounded border border-amber-800/50">
            <WifiOff className="w-2.5 h-2.5" />
            <span>Offline SQLite</span>
          </div>
        </div>

        {/* Mobile App Canvas */}
        <div className="p-3 sm:p-4 space-y-2.5">
          {/* Active Inspection Card */}
          <div className="bg-slate-900/90 p-3 rounded-lg border border-slate-800 space-y-2">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-mono text-cyan-400 uppercase">
                  Active Site Inspection
                </span>
                <p className="text-xs sm:text-sm font-bold text-white">
                  Industrial Facility #402
                </p>
              </div>
              <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-cyan-400" />
                Gujranwala
              </span>
            </div>

            {/* Checklist */}
            <div className="space-y-1.5 text-[11px] font-mono">
              <div className="flex items-center justify-between p-1.5 bg-slate-950 rounded border border-slate-800/80">
                <span className="flex items-center gap-1.5 text-slate-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  Structural Foundation
                </span>
                <span className="text-emerald-400 text-[10px]">Verified</span>
              </div>
              <div className="flex items-center justify-between p-1.5 bg-slate-950 rounded border border-slate-800/80">
                <span className="flex items-center gap-1.5 text-slate-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  HVAC Pressure Valve
                </span>
                <span className="text-emerald-400 text-[10px]">Passed</span>
              </div>
              <div className="flex items-center justify-between p-1.5 bg-slate-950 rounded border border-slate-800/80">
                <span className="flex items-center gap-1.5 text-slate-200">
                  <Camera className="w-3.5 h-3.5 text-cyan-400" />
                  3 Geotagged Photos
                </span>
                <span className="text-cyan-300 text-[10px]">Local Cache</span>
              </div>
            </div>

            {/* Queue Bar */}
            <div className="pt-1 flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span>Sync Queue: 3 items cached</span>
              <span className="text-cyan-300 font-semibold">Auto-Sync on Connect</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // AI Support Bot & Classifier
  return (
    <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950 text-white font-sans shadow-lg">
      {/* Top Header */}
      <div className="bg-slate-900/90 px-3 py-2 border-b border-slate-800 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <Bot className="w-3.5 h-3.5 text-cyan-400" />
          <span className="text-[11px] font-mono text-slate-300">
            AI Triage & Context Classifier
          </span>
        </div>
        <span className="text-[10px] font-mono bg-blue-950 text-cyan-300 px-1.5 py-0.5 rounded border border-blue-800/60">
          320ms SLA
        </span>
      </div>

      {/* Stream Canvas */}
      <div className="p-3 sm:p-4 space-y-2.5 text-xs">
        {/* Incoming Customer Message Bubble */}
        <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 space-y-1">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>Customer Inquiry</span>
            <span>Channel: Web Widget</span>
          </div>
          <p className="text-xs text-white font-medium">
            &ldquo;Can your ERP connect to multiple regional warehouses and sync inventory offline?&rdquo;
          </p>
        </div>

        {/* Vector Routing Breakdown */}
        <div className="grid grid-cols-2 gap-2 font-mono text-[10px]">
          <div className="p-1.5 rounded bg-slate-900/80 border border-slate-800">
            <span className="text-slate-400 block">Vector Embedding</span>
            <span className="text-emerald-400 font-bold">Cosine: 0.942</span>
          </div>
          <div className="p-1.5 rounded bg-slate-900/80 border border-slate-800">
            <span className="text-slate-400 block">Classified Category</span>
            <span className="text-cyan-300 font-bold">Enterprise ERP</span>
          </div>
        </div>

        {/* AI Action / Dispatch */}
        <div className="p-2 rounded bg-slate-900/70 border border-slate-800 font-mono text-[10px] text-slate-300 flex items-center justify-between">
          <span className="text-slate-400">Action:</span>
          <span className="text-emerald-400 font-semibold">
            Routed to Principal Solutions Engineer
          </span>
        </div>
      </div>
    </div>
  );
}
