import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Navbar() {
  return (
    <div className="sticky top-0 z-50 text-black w-full border-b-1 bg-white/80 backdrop-blur-sm">
      <div className="container mx-auto flex items-center justify-between px-12 py-2 h-18 font-bold">
        <img src="/TixLogo.png" alt="Tix Logo" className="h-15 w-15" />
        <div className="Tix">
          <div className="flex items-center justify-center gap-2 md:gap-8 font-semibold">
            <a href="featuresdontexistyetlmao">Features</a>
            <a href="industriesthingy">Industries</a>
            <a href="howmuchrobuxdoesitcost">Pricing</a>
            <a href="iwannabuytickets">Buy Tickets</a>
          </div>
        </div>
        <div className="px-4 gap-4 flex items-center justify-center font-semibold">
          <a href="ineedhelphere">Support</a>
          <Button asChild size="sm" variant="transparent">
            <Link href="/login">Login</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
