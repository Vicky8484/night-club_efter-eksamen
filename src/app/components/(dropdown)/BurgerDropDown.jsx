"use client";

import {Menu, MenuButton, MenuItem, MenuItems} from "@headlessui/react";
import Link from "next/link";
import {ImMenu} from "react-icons/im";

export default function BurgerDropDown({links, pathname}) {
  return (
    <Menu
      as="nav"
      aria-label="Hovednavigation"
      className="relative z-1000 inline-block md:hidden"
    >
      <MenuButton className="menuToggle" type="button" aria-label="Åbn menu">
        <ImMenu className="size-7" />
      </MenuButton>

      <MenuItems
        as="ul"
        anchor="bottom end"
        className="z-1001 mt-2 w-48 rounded-md bg-(--subtle) p-2 shadow-lg"
      >
        {links.map(({href, label}) => (
          <MenuItem as="li" key={href}>
            <Link
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className={`block rounded-md px-3 py-2 transition-colors duration-300 ease-in-out ${
                pathname === href
                  ? "bg-(--accent1) hover:bg-(--accent1) text-foreground"
                  : "hover:bg-foreground/10 text-foreground focus:bg-(--color-accent-hover)"
              }`}
            >
              {label}
            </Link>
          </MenuItem>
        ))}
      </MenuItems>
    </Menu>
  );
}
