"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IoClose, IoMenu } from "react-icons/io5";
import Icon from "@/components/Icon/Icon";
import css from "./Header.module.css";

export default function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const linkClass = (active: boolean) =>
    active ? `${css.link} ${css.active}` : css.link;

  const closeMenu = () => setIsOpen(false);

  return (
    <header className={css.header}>
      <Link
        href="/"
        className={css.logo}
        aria-label="TravelTrucks"
        onClick={closeMenu}
      >
        <Icon name="travel-trucks" width={136} height={15} />
      </Link>

      <button
        type="button"
        className={css.burger}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="main-menu"
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? <IoClose size={28} /> : <IoMenu size={28} />}
      </button>

      <nav
        id="main-menu"
        className={isOpen ? `${css.menu} ${css.open}` : css.menu}
      >
        <ul className={css.nav}>
          <li>
            <Link
              href="/"
              className={linkClass(pathname === "/")}
              onClick={closeMenu}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              href="/catalog"
              className={linkClass(pathname.startsWith("/catalog"))}
              onClick={closeMenu}
            >
              Catalog
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
