import Link from "next/link";
import { Compass } from "lucide-react";
import { CareerosLogo } from "@/components/brand/CareerosLogo";
import { Button } from "@/components/ui/button";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#050814] bg-careeros-radial flex flex-col items-center justify-center px-4 text-center space-y-5">
      <CareerosLogo size="lg" />
      <div className="space-y-2 max-w-md">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-[#0b1020] px-3 py-1 text-xs text-cyan-300">
          <Compass className="h-3.5 w-3.5" />
          404 • Route Not Found
        </div>
        <h1 className="text-2xl font-bold text-white">
          This career route does not exist
        </h1>
        <p className="text-sm text-slate-400">
          Head back to the CareerOS landing page or jump directly into your Command Center.
        </p>
      </div>
      <div className="flex gap-3">
        <Link href="/">
          <Button variant="outline">Home</Button>
        </Link>
        <Link href="/dashboard">
          <Button>Enter CareerOS</Button>
        </Link>
      </div>
    </div>
  );
}
