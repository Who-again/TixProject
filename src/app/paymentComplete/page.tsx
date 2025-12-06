import React from "react";
import Link from "next/link";
import { Check, ArrowLeft } from "lucide-react";

export default function PaymentCompletePage() {
  return (
    <div className="min-h-screen flex flex-col relative">
      <div className="h-[40vh] w-full bg-[#020817]"></div>
      <div className="flex-1 w-full bg-[#F5F5F5]"></div>
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="w-full max-w-[800px] bg-[#A82FFC] flex flex-col items-center justify-center text-center py-16 px-8 shadow-2xl">
          <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center mb-8">
            <Check className="w-16 h-16 text-[#A82FFC]" strokeWidth={3} />
          </div>
          <h1 className="text-white text-6xl font-bold mb-4">Hooray!</h1>
          <h2 className="text-white text-2xl font-semibold mb-12 max-w-lg leading-snug">
            Payment Completed, Your Ticket will be sent to your email shortly.
          </h2>
          <p className="text-white/90 text-sm mb-4 font-normal">
            You may return to the main menu.
          </p>
          <Link
            href="/"
            className="flex items-center gap-2 text-white text-sm hover:underline transition-all font-light"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Go back</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
