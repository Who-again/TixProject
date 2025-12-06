"use client";

import React from "react";
import { motion } from "motion/react";

export default function Carousel() {
  const images = [
    "/twitch_logo.svg",
    "/twitch_logo.svg",
    "/twitch_logo.svg",
    "/twitch_logo.svg",
    "/twitch_logo.svg", // add whatever pics you want
  ];

  const allImages = [...images, ...images];

  return (
    <div className="w-full flex items-center justify-center py-10">
      <div className="w-full border border-purple-400 overflow-hidden backdrop-blur-lg bg-white/50 p-8 shadow-[0px_20px_35px_0px_rgba(119,119,119,0.25)]">
        <motion.div
          initial={{ x: 0 }}
          animate={{ x: "-100%" }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex gap-4"
        >
          {allImages.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`Carousel image ${index + 1}`}
              className="w-40 h-32 lg:w-80 lg:h-64 max-w-[320px] max-h-[256px] object-contain rounded-lg flex-shrink-0"
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}
