"use client";

import { usePathname } from "next/navigation";

type PublicChromeProps = {
  navbar: React.ReactNode;
  footer: React.ReactNode;
  children: React.ReactNode;
};

export default function PublicChrome({ navbar, footer, children }: PublicChromeProps) {
  const pathname = usePathname();
  const isCmsRoute = pathname.startsWith("/outstatic") || pathname.startsWith("/api/outstatic");

  if (isCmsRoute) {
    return <>{children}</>;
  }

  return (
    <>
      {navbar}
      {children}
      {footer}
    </>
  );
}
