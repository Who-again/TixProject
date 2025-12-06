import React from "react";
import { CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function PaymentInfoPage() {
  return (
    <div className="min-h-screen bg-white flex justify-center py-20 font-normal">
      <div className="w-full max-w-[600px] px-6 flex flex-col gap-8">
        {/* Payment Method Selection */}
        <div className="flex flex-col gap-6">
          <div className="flex justify-between items-start">
            <h1 className="text-3xl font-bold text-black">
              How would you like to pay?
            </h1>
            <div className="flex flex-col items-end">
              <span className="text-[10px] text-gray-500 leading-tight">
                secured
              </span>
              <span className="text-[10px] text-gray-500 leading-tight">
                by INSURANCE NAME
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {/* PayPal */}
            <button className="h-12 bg-[#FFC439] rounded border border-gray-200 flex items-center justify-center hover:bg-[#ffb81c] transition-colors">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg"
                alt="PayPal"
                className="h-6 w-auto"
              />
            </button>

            {/* Apple Pay */}
            <button className="h-12 bg-white rounded border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/b/b0/Apple_Pay_logo.svg"
                alt="Apple Pay"
                className="h-6 w-auto"
              />
            </button>

            {/* Google Pay */}
            <button className="h-12 bg-white rounded border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/f/f2/Google_Pay_Logo.svg"
                alt="Google Pay"
                className="h-6 w-auto"
              />
            </button>
          </div>
        </div>

        {/* Credit/Debit Card Section */}
        <div className="flex flex-col gap-4">
          <h2 className="text-xl font-normal text-black">Credit/Debit Card</h2>

          {/* Cardholder Name */}
          <input
            type="text"
            placeholder="Cardholder Name"
            className="w-full h-12 px-4 border border-gray-400 rounded-md text-lg placeholder:text-gray-400 focus:outline-none focus:border-purple-600"
          />

          {/* Card Number */}
          <div className="relative w-full">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600">
              <CreditCard className="w-8 h-8" strokeWidth={1.5} />
            </div>
            <input
              type="text"
              placeholder="123 456 789 000"
              className="w-full h-12 pl-14 pr-32 border border-gray-400 rounded-md text-lg placeholder:text-gray-300 focus:outline-none focus:border-purple-600"
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
              {/* Payment Icons Placeholder - using simple colored divs/svgs for visual rep */}
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/American_Express_logo_%282018%29.svg/1200px-American_Express_logo_%282018%29.svg.png"
                className="h-5 w-auto object-contain"
                alt="Amex"
              />
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/JCB_logo.svg/1280px-JCB_logo.svg.png"
                className="h-5 w-auto object-contain"
                alt="JCB"
              />
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/2560px-Visa_Inc._logo.svg.png"
                className="h-3 w-auto object-contain mt-1"
                alt="Visa"
              />
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1280px-Mastercard-logo.svg.png"
                className="h-5 w-auto object-contain"
                alt="Mastercard"
              />
            </div>
          </div>

          {/* CVV and Expiry */}
          <div className="flex flex-row gap-4 items-start">
            <input
              type="text"
              placeholder="CVV/CVN"
              className="w-1/3 h-12 px-4 border border-gray-400 rounded-md text-lg placeholder:text-gray-300 text-center focus:outline-none focus:border-purple-600"
            />
            <input
              type="text"
              placeholder="01/99"
              className="w-1/3 h-12 px-4 border border-gray-400 rounded-md text-lg placeholder:text-gray-300 text-center focus:outline-none focus:border-purple-600"
            />
            <p className="text-[10px] leading-tight text-black w-1/3 pt-1">
              Make sure every information is correct, we are not responsible for
              any losses.*
            </p>
          </div>

          {/* Registered Address */}
          <input
            type="text"
            placeholder="Registered Address"
            className="w-full h-12 px-4 border border-gray-400 rounded-md text-lg placeholder:text-gray-300 focus:outline-none focus:border-purple-600"
          />

          {/* Save Info Checkbox */}
          <div className="flex items-center gap-2 mt-1">
            <input
              type="checkbox"
              id="save-info"
              className="w-5 h-5 border-gray-400 rounded text-purple-600 focus:ring-purple-600"
            />
            <label
              htmlFor="save-info"
              className="text-sm text-gray-700 font-normal"
            >
              Save my payment information for easier purchase.
            </label>
          </div>
        </div>

        {/* Payment Options */}
        <div className="flex flex-col gap-4">
          {/* Pay Nothing Option */}
          <div className="border border-gray-500 rounded-md p-4 relative">
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                className="mt-1 w-5 h-5 border-gray-400 rounded"
              />
              <div className="flex flex-col pr-20">
                <h3 className="font-bold text-lg">
                  Pay Nothing until 01/01/2069
                </h3>
                <p className="text-sm text-black mt-1">
                  Book this event with <span className="font-bold">Zero</span>{" "}
                  cost today! Available only for{" "}
                  <span className="font-bold">Credit Cards</span> and{" "}
                  <span className="font-bold">PayLater</span> payment methods.
                  Terms of Services apply.
                </p>
                <a href="#" className="text-purple-600 text-sm font-bold mt-1">
                  Learn more.
                </a>
              </div>
            </div>
            <div className="absolute bottom-4 right-4 flex gap-1">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/American_Express_logo_%282018%29.svg/1200px-American_Express_logo_%282018%29.svg.png"
                className="h-4 w-auto object-contain"
                alt="Amex"
              />
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/JCB_logo.svg/1280px-JCB_logo.svg.png"
                className="h-4 w-auto object-contain"
                alt="JCB"
              />
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/2560px-Visa_Inc._logo.svg.png"
                className="h-2.5 w-auto object-contain mt-0.5"
                alt="Visa"
              />
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1280px-Mastercard-logo.svg.png"
                className="h-4 w-auto object-contain"
                alt="Mastercard"
              />
            </div>
          </div>

          {/* Pay Now Option */}
          <div className="border border-gray-500 rounded-md p-4">
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                className="mt-1 w-5 h-5 border-gray-400 rounded"
              />
              <div className="flex flex-col">
                <h3 className="font-bold text-lg">Pay Now</h3>
                <p className="text-sm text-black mt-1">
                  Pay in full using Credit/Debit Card, or other available
                  methods.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Note Section */}
        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-normal text-black border-b border-black pb-1">
            Note
          </h2>
          <textarea
            placeholder="Special request. (Optional, Not guaranteed.)"
            className="w-full h-48 p-4 border border-gray-500 rounded-md text-lg placeholder:text-gray-300 resize-none focus:outline-none focus:border-purple-600"
          />
        </div>

        {/* Footer Button */}
        <div className="flex justify-center mt-4 border-t border-black pt-8">
          <Button className="w-full max-w-[300px] h-14 text-xl font-semibold bg-[#A82FFC] hover:bg-[#902ce0] rounded-lg">
            <Link href="/paymentComplete">Purchase ticket</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
