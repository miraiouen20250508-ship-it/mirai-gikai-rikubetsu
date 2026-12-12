import Link from "next/link";
import { SITE_NAME } from "@/config/site";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="brand" aria-label={`${SITE_NAME} トップへ`}>
          {/* 独自ロゴ（天文台ドームと星を模した簡易マーク）。チームみらいのロゴは使わない */}
          <svg
            width="36"
            height="36"
            viewBox="0 0 48 48"
            role="img"
            aria-label="天文台ドームと星のマーク"
            className="brand-mark"
          >
            <path d="M10 34 A14 14 0 0 1 38 34 Z" fill="var(--primary)" />
            <rect x="8" y="34" width="32" height="5" fill="var(--primary)" />
            <path d="M24 4 L26 10 L32 10 L27 14 L29 20 L24 16 L19 20 L21 14 L16 10 L22 10 Z" fill="var(--accent)" />
          </svg>
          <span>{SITE_NAME}</span>
        </Link>
        <nav aria-label="サイト内案内">
          <ul className="nav-list">
            <li>
              <Link href="/#sessions">会期ごとの議案・質問</Link>
            </li>
            <li>
              <Link href="/#members">議員名簿</Link>
            </li>
            <li>
              <Link href="/about">このサイトについて</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
