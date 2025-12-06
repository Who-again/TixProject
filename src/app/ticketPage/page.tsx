import React from "react";
import Card from "@/components/ui/TicketCard";

export default function TicketCard() {
  return (
    <div className="flex flex-col w-full">
      <div className="relative w-full h-[500px]">
        <img
          src="/CSMajor.webp"
          alt="Tix software interface"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
          <h2 className="text-white text-2xl md:text-4xl font-bold">
            Want to visit your dream event?
          </h2>
          <p className="text-white text-lg mt-4">We got You.</p>
        </div>
      </div>
      <div className="flex justify-center w-full bg-white py-[50px]">
        <div className="w-full max-w-[1200px] flex flex-col">
          <h1 className="font-bold text-[22px] mb-5 text-center md:text-left px-4">
            Popular Events
          </h1>
          <div className="flex flex-col items-center justify-center gap-5 px-4 w-full md:flex-row md:overflow-x-auto md:justify-start md:pb-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Card key={i} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
