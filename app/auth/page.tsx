import { Button } from "@/components/ui/button";
import Link from "next/link";
import React from "react";

const links = [
  { href: "/auth/sign-up", lable: "Sign Up" },
  { href: "/auth/sign-in", lable: "Sign In" },
];
export default function Page() {
  return (
    <div>
      <h1 className="text-foreground">Sign up for your Eire account</h1>
      <div className="flex gap-4">
        {links.map(({ href, lable }) => (
          <Button asChild key={href}>
            <Link href={href}>{lable}</Link>
          </Button>
        ))}
      </div>
    </div>
  );
}
