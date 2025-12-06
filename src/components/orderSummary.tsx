"use client";

import type React from "react";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const TICKET_PRICE = 29.99;
const DISCOUNT_PER_TICKET = 10;

export default function OrderSummary() {
  const [quantity, setQuantity] = useState(1);

  // Calculate prices
  const ticketsSubtotal = quantity * TICKET_PRICE;
  const totalDiscount = quantity * DISCOUNT_PER_TICKET;
  const finalPrice = ticketsSubtotal - totalDiscount;

  // Handle quantity changes
  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.max(1, Number.parseInt(e.target.value) || 1);
    setQuantity(value);
  };

  const incrementQuantity = () => setQuantity((q) => q + 1);
  const decrementQuantity = () => setQuantity((q) => (q > 1 ? q - 1 : 1));

  return (
    <div className="w-full max-w-sm max-h-max h-auto bg-card rounded-3xl border border-border p-6 md:p-8 shadow-lg">
      {/* Header */}
      <h2 className="text-3xl font-bold text-foreground mb-8">Order summary</h2>

      {/* Items Section */}
      <div className="space-y-4 mb-6 font-normal">
        {/* Tickets Row */}
        <div className="flex justify-between items-center">
          <span className="text-lg text-foreground">Tickets</span>
          <span className="text-lg text-foreground font-medium">
            {quantity} x ${TICKET_PRICE.toFixed(2)}
          </span>
        </div>

        {/* Discount Row */}
        <div className="flex justify-between items-center">
          <span className="text-lg text-foreground">Discount</span>
          <span className="text-lg text-foreground font-medium">
            -${totalDiscount.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-border mb-6"></div>

      {/* Bottom Section */}
      <div className="space-y-4">
        {/* Quantity Control */}
        <div className="flex items-center justify-between font-normal">
          <span className="text-foreground font-medium">Quantity</span>
          <div className="flex items-center gap-2">
            <button
              onClick={decrementQuantity}
              className="w-10 h-10 rounded-lg border border-border text-foreground hover:bg-muted transition-colors"
              aria-label="Decrease quantity"
            >
              −
            </button>
            <input
              type="number"
              value={quantity}
              onChange={handleQuantityChange}
              className="w-16 h-10 rounded-lg border border-border text-center text-foreground bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              min="1"
              aria-label="Quantity"
            />
            <button
              onClick={incrementQuantity}
              className="w-10 h-10 rounded-lg border border-border text-foreground hover:bg-muted transition-colors"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
        </div>

        {/* Final Price and CTA */}
        <div className="flex items-center justify-between pt-2">
          <div>
            <span className="text-foreground font-medium">Final price</span>
            <div className="text-2xl font-bold text-foreground mt-1">
              ${finalPrice.toFixed(2)}
            </div>
          </div>
          <Button asChild size="smSquare" variant="fill">
            <Link href="/paymentInfo" className="text-white">
              Buy tickets
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
