import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/apartments", label: "Apartments" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <nav>
      <ul className="flex items-center gap-6 text-sm font-medium text-neutral-700">
        {links.map((link) => {
          return (
            <li key={link.href}>
              <Link className="transition hover:text-neutral-900" href={link.href}>
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

