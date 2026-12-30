import Image from "next/image";
import Link from "next/link";

const navigation = [
  { label: "Events", href: "/#booking" },
  { label: "Bands", href: "/#bands" },
  { label: "Shows", href: "/#shows" },
  { label: "Music", href: "/music" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="wordmark" href="/" aria-label="Reid Poole home">
        <span aria-hidden="true">
          <Image
            src="/images/projects/poole-and-the-gang/monogram.jpg"
            alt=""
            fill
            sizes="36px"
          />
        </span>
        <strong>Reid Poole</strong>
      </Link>

      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.map((item) => (
          <Link href={item.href} key={item.label}>
            {item.label}
          </Link>
        ))}
      </nav>

      <Link className="header-cta" href="/book">
        Book music
      </Link>

      <details className="mobile-nav">
        <summary>
          <span>Menu</span>
          <i aria-hidden="true" />
        </summary>
        <nav aria-label="Mobile navigation">
          {navigation.map((item) => (
            <Link href={item.href} key={item.label}>
              {item.label}
            </Link>
          ))}
          <Link className="mobile-book-link" href="/book">
            Book music <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </details>
    </header>
  );
}
