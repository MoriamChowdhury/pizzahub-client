import Link from "next/link";
import { MapPin, Store, Crown, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import type { MenuItem } from "@/lib/types";

export default function MenuCard({ item }: { item: MenuItem }) {
  const isPremium = item.vendor?.subscriptionPlan === "premium";

  return (
    <Card className="group flex h-full flex-col gap-0 overflow-hidden rounded-[26px] border border-[#E3D6C0] bg-[#FFFCF6] p-0 shadow-[0_16px_34px_-24px_rgba(90,45,20,0.45)] ring-0 transition duration-300 hover:-translate-y-1.5 hover:border-red-700/30 hover:shadow-[0_28px_48px_-24px_rgba(150,45,25,0.5)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-white/10 dark:bg-stone-900">
      {/* Image */}
      <div className="relative m-2.5 mb-0 aspect-[4/3] overflow-hidden rounded-[18px] bg-muted">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.images?.[0] || "/hero.jpg"}
          alt={item.itemName}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent transition-all duration-1000 group-hover:left-[130%] motion-reduce:hidden"
        />
        {isPremium && (
          <Badge className="absolute left-3 top-3 gap-1 rounded-full border border-white/30 bg-gradient-to-r from-amber-500 to-orange-600 px-3 py-1 font-bold text-white shadow-lg">
            <Crown className="h-3 w-3" /> Premium
          </Badge>
        )}
        <Badge className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 font-semibold text-[#783D24] backdrop-blur hover:bg-white/90">
          {item.category}
        </Badge>
      </div>

      <CardContent className="flex flex-1 flex-col px-5 pb-4 pt-4">
        {/* Price sticker: chobir kinare */}
        <p className="relative z-10 -mt-10 mr-0 flex h-[72px] w-[72px] items-center justify-center self-end rounded-full border-4 border-[#FFFCF6] bg-gradient-to-br from-amber-300 to-amber-500 text-base font-extrabold text-[#5A2414] shadow-lg transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110 dark:border-stone-900">
          ৳{item.price}
        </p>

        <h3 className="font-heading -mt-2 line-clamp-1 text-xl font-bold text-[#3B2A1E] transition-colors group-hover:text-red-700 dark:text-stone-100 dark:group-hover:text-amber-300">
          {item.itemName}
        </h3>

        <div className="mt-3 space-y-2 text-sm text-[#6F685C] dark:text-stone-400">
          <p className="flex items-center gap-2">
            <Store className="h-4 w-4 shrink-0 text-[#B66A36]" />
            <span className="line-clamp-1 font-semibold">
              {item.vendor?.businessName || item.vendor?.name}
            </span>
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-[#B66A36]" />
            <span className="line-clamp-1">{item.location}</span>
          </p>
        </div>
      </CardContent>

      <CardFooter className="border-t-2 border-dashed border-[#E3D6C0] bg-transparent px-5 py-4 dark:border-white/10">
        <Button
          asChild
          className="h-11 w-full rounded-full bg-[#783D24] text-[15px] font-bold text-white transition-colors hover:bg-[#783D24] group-hover:bg-red-700 dark:bg-amber-300 dark:text-stone-950 dark:group-hover:bg-amber-200"
        >
          <Link href={`/menu/${item._id}`} className="inline-flex items-center gap-2">
            View Details
            <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}