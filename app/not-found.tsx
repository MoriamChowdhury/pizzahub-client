import Link from "next/link";
import { Pizza } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-4 text-center">
      <span className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary">
        <Pizza className="h-10 w-10" />
      </span>
      <h1 className="text-6xl font-extrabold text-primary">404</h1>
      <h2 className="text-2xl font-bold">Page not found</h2>
      <p className="max-w-md text-muted-foreground">
        Oops! The page you are looking for does not exist or has been moved.
      </p>
      <div className="flex gap-3">
        <Button asChild><Link href="/">Back to Home</Link></Button>
        <Button asChild variant="outline"><Link href="/menu">Browse Menu</Link></Button>
      </div>
    </div>
  );
}