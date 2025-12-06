import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";
import { MapPin } from "lucide-react";
import { Calendar } from "lucide-react";
import { Crown } from "lucide-react";
import { Hamburger } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function TicketsPage() {
  return (
    <div className="min-h-min min-w-min">
      <div className="justify-center m-2 w-80 h-130 bg-white rounded-tl-[10] rounded-br-[10] rounded-bl-[50] rounded-tr-[50] shadow-[0px_20px_35px_0px_rgba(119,119,119,0.25)]">
        <div className="">
          <img
            src="/blastMajor2.webp"
            alt="Coming Soon"
            className="flex rounded-tl-[10] rounded-tr-[50] p-1 w-full h-45 mb-5"
          />
          <div className="flex flex-row">
            {/* left side */}
            <div className="flex-1 flex flex-col">
              <div className="flex text-center justify-center items-center flex-col text-white bg-gradient-to-r from-[#A82FFC] to-[#8A38F5] w-35 h-18 rounded-r-[100]">
                <h1 className="max-h-7 font-semibold text-[24px]">$19.99</h1>
                <span className="font-normal text-[12px] ml-8">
                  <s>$29.99</s>
                </span>
              </div>
              <div className="flex text-left flex-col max-w-[160px] m-2">
                <h1 className="font-extrabold text-[24px]">CS2 Austin Major</h1>
                <p className="font-normal text-[12px]">
                  Experience 2025's CS2 Major in Austin, Texas. Meet new people
                  and socialize.
                </p>
                <div className="flex flex-col gap-2 ml-3 mt-2">
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3 w-3" />
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-1">
                    <Badge className="text-xs" variant="default">
                      250+ tickets sold
                    </Badge>
                    <Badge className="text-xs" variant="default">
                      Major
                    </Badge>
                    <Badge className="text-xs" variant="default">
                      ...
                    </Badge>
                  </div>
                </div>
              </div>
            </div>

            {/* divider */}
            <div className="w-[1.5px] bg-purple-400"></div>

            {/* right side */}
            <div className="flex-1 flex flex-col">
              <div className="flex text-left flex-col max-w-[160px] mt-6 m-2 gap-2">
                <div className="flex flex-row items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  <h1 className="font-normal text-[11px]">Austin, TX</h1>
                </div>
                <div className="flex flex-row items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <h1 className="font-normal text-[11px]">
                    June 3rd - 22th, 2025
                  </h1>
                </div>
                <div className="flex flex-row items-center gap-1">
                  <Crown className="h-4 w-4" />
                  <h1 className="font-normal text-[11px]">Premium Seats</h1>
                </div>
                <div className="flex flex-row items-center gap-1">
                  <Hamburger className="h-4 w-4" />
                  <h1 className="font-normal text-[11px]">1 Free drink</h1>
                </div>
                <div>
                  <div className="flex flex-col justify-center items-center w-full mt-30">
                    <h1 className="text-center font-normal text-[12px]">
                      Hosted by Blast.tv
                    </h1>
                    <Button asChild size="sm" variant="fill">
                      <Link href="/eventInfo" className="text-white">
                        Buy
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
