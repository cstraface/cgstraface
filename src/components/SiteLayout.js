import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { nav, social } from "@/src/content/site";

export default function SiteLayout({ children }) {
  const { pathname } = useRouter();
  const onHome = pathname === "/";
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const href = (hash) => (onHome ? hash : `/${hash}`);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="header">
        <div className="container header__inner">
          <Link href="/" className="brand" aria-label="Home">
            <img src="/img/logo/logo.png" alt="cgs" width="105" height="24" />
          </Link>
          <nav className={`nav ${open ? "is-open" : ""}`} aria-label="Main">
            {nav.map((item) => (
              <a key={item.href} href={href(item.href)} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            ))}
            <Link href="/intake" className="btn btn--small" onClick={() => setOpen(false)}>
              Start a project
            </Link>
          </nav>
          <button
            className="menu-toggle"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <main id="main">{children}</main>

      <footer className="footer">
        <div className="container footer__inner">
          <p>© {new Date().getFullYear()} Brick Enterprises LLC. All rights reserved.</p>
          <ul className="footer__social">
            {social.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </>
  );
}
