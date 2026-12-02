"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "@/components/Icon/Icon";
import css from "./Header.module.css";

export default function Header() {
  const pathname = usePathname();

  const linkClass = (active: boolean) =>
    active ? `${css.link} ${css.active}` : css.link;

  return (
    <header className={css.header}>
      <Link href="/" className={css.logo} aria-label="TravelTrucks">
        <Icon name="travel-trucks" width={136} height={15} />
      </Link>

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
