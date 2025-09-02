import { Button } from "@/components/ui/button";
import Link from "next/link";

const links = [
  { href: "auth/onboarding/student", lable: "Student Sign Up" },
  { href: "auth/onboarding/teacher", lable: "Teacher Sign Up" },
];
export default function Page() {
  return (
    <div>
      <h1 className="text-foreground">Select you role for you Eire Account</h1>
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
