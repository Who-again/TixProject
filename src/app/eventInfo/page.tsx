import React from "react";
import OrderSummary from "@/components/orderSummary";

export default function eventInfoPage() {
  return (
    <div className="relative min-h-screen flex flex-col lg:flex-row gap-10 lg:gap-20">
      <div className="absolute bg-[#E4E4E4] w-full h-40 lg:h-80 rounded-b-2xl"></div>
      <div className="flex flex-col py-10 px-4 lg:py-20 lg:px-40 z-10 w-full lg:w-2/3">
        <img
          src="/blastMajor2.webp"
          alt="Event Banner"
          className="w-full h-auto lg:h-[360px] object-cover rounded-3xl"
        />
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center px-4 lg:px-8 py-4 border-b border-black gap-4 md:gap-20 w-full">
          <h1 className="text-2xl md:text-[38px] font-bold">
            CS2 Austin Major Ticket
          </h1>
          <span className="text-sm md:text-[12px] font-normal md:mt-10">
            Hosted by Blast.tv
          </span>
        </div>
        <div className="flex lg:hidden justify-center w-full py-6">
          <OrderSummary />
        </div>
        <div className="flex flex-col px-4 lg:px-10 py-4 border-b border-black w-full">
          <h1 className="text-lg md:text-[22px] font-semibold">Description</h1>
          <span className="text-sm md:text-base font-light">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus
            luctus, magna ut lacinia vestibulum, leo purus auctor lacus, et
            gravida nisi leo at nulla. Orci varius natoque penatibus et magnis
            dis parturient montes, nascetur ridiculus mus. Suspendisse porta,
            eros non gravida pulvinar, nisi quam consequat mauris, et egestas
            purus metus quis leo. Etiam sodales sollicitudin nulla, non luctus
            libero ornare ut. Etiam pretium tellus magna, eu ullamcorper velit
            fringilla quis. Pellentesque a justo a massa vestibulum egestas nec
            eu sem. Nulla facilisi.
          </span>
        </div>
        <div className="flex flex-col px-4 lg:px-10 py-4 border-b border-black w-full">
          <h1 className="text-lg md:text-[22px] font-semibold">Location</h1>
          <span className="text-sm md:text-base font-light">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus
            luctus, magna ut lacinia vestibulum, leo purus auctor lacus, et
            gravida nisi leo at nulla. Orci varius natoque penatibus et magnis
            dis parturient montes, nascetur ridiculus mus. Suspendisse porta,
            eros non gravida pulvinar, nisi quam consequat mauris, et egestas
            purus metus quis leo. Etiam sodales sollicitudin nulla, non luctus
            libero ornare ut. Etiam pretium tellus magna, eu ullamcorper velit
            fringilla quis. Pellentesque a justo a massa vestibulum egestas nec
            eu sem. Nulla facilisi.
          </span>
          <h2 className="text-lg md:text-[22px] font-semibold mt-4">Date</h2>
          <span className="text-sm md:text-base font-light">
            6/7/20 something i forgot
          </span>
        </div>
        <div className="flex flex-col px-4 lg:px-10 py-4 border-b border-black w-full">
          <h1 className="text-lg md:text-[22px] font-semibold">Stages</h1>
          <span className="text-sm md:text-base font-light">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus
            luctus, magna ut lacinia vestibulum, leo purus auctor lacus, et
            gravida nisi leo at nulla. Orci varius natoque penatibus et magnis
            dis parturient montes, nascetur ridiculus mus. Suspendisse porta,
            eros non gravida pulvinar, nisi quam consequat mauris, et egestas
            purus metus quis leo. Etiam sodales sollicitudin nulla, non luctus
            libero ornare ut. Etiam pretium tellus magna, eu ullamcorper velit
            fringilla quis. Pellentesque a justo a massa vestibulum egestas nec
            eu sem. Nulla facilisi.
          </span>
        </div>
      </div>
      <div className="hidden lg:flex z-10 p-4 lg:p-10 lg:m-10 justify-center w-full lg:w-1/3">
        <OrderSummary />
      </div>
    </div>
  );
}
