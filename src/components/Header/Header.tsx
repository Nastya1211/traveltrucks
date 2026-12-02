"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import css from "./Header.module.css";

export default function Header() {
  const pathname = usePathname();

  const linkClass = (active: boolean) =>
    active ? `${css.link} ${css.active}` : css.link;

  return (
    <header className={css.header}>
      <Link href="/"></Link>

      <nav>
        <ul className={css.nav}>
          <li>
            <Link href="/" className={linkClass(pathname === "/")}>
              Home
            </Link>
          </li>
          <li>
            <Link
              href="/catalog"
              className={linkClass(pathname.startsWith("/catalog"))}
            >
              Catalog
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
