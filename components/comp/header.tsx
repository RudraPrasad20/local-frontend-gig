import Link from "next/link";
import { Button } from "../ui/button";
import { ModeToggle } from "../toggle";
import { ArrowRight } from "lucide-react";
// Assuming shadcn/ui Button component

export function Header() {
  return (
    <header className="flex items-center justify-between p-4 lg:px-8 py-6">
      <div className="flex items-center space-x-8">
        <Link href="#" className="flex items-center">
          <span className="font-bold text-lg">CONSULTANT</span>
        </Link>
        <nav className="hidden lg:flex space-x-6">
          <Link href="#" className="text-sm font-medium">
            About
          </Link>
          <Link href="#" className="text-sm font-medium">
            Services
          </Link>
          <Link href="#" className="text-sm font-medium">
            Team
          </Link>
          <Link href="#" className="text-sm font-medium">
            Contact
          </Link>
        </nav>
      </div>
      <div className="flex items-center space-x-4">
        <ModeToggle />
        <Button className=" rounded-full px-6 py-3 text-sm font-medium">
          Contact <ArrowRight />
        </Button>
      </div>
    </header>
  );
}
