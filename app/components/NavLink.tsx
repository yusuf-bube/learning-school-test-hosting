"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

const NavLink = ({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) => {
  const pathname = usePathname();
  const isActive = pathname.endsWith(href);

  return (
    <Link
      href={href}
      className={clsx(
        "p-2 rounded-md transition font-normal text-sm text-sidebar-foreground",
        isActive
          ? "bg-sidebar-accent bg-red text-sidebar-accent-foreground"
          : "text-sidebar-foreground hover:text-gray-900"
      )}
    >
      {children}
    </Link>
  );
};

export default NavLink;
