import Image from "next/image";
import Link from "next/link";

export function Logo({ inverse = false, className = "" }: { inverse?: boolean; className?: string }) {
  return (
    <Link href="/" className={`brand-logo ${className}`} aria-label="Hantalyze home">
      <Image
        src={inverse ? "/brand/logo-dark.png" : "/brand/logo-light.png"}
        alt="Hantalyze — Software and Digital Solutions Studio"
        width={1973}
        height={538}
        priority
        sizes="180px"
      />
    </Link>
  );
}
