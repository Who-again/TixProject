import React from "react";

const TestimonyCard = ({ variant = "right" }) => {
  const isLeft = variant === "left";

  return (
    // Container: Removed fixed centering that might fight with parent layouts
    <div className="flex items-center justify-center p-4 lg:p-8">
      {/* Wrapper: 
         - Mobile: w-full (fits screen)
         - Desktop: max-w-5xl (keeps your original constraint)
      */}
      <div className="relative w-full max-w-sm lg:max-w-5xl mt-10 lg:mt-0">
        {/* --- PROFILE IMAGE & DECORATION --- */}
        {/* MOBILE STRATEGY: 
           - relative: Stacks normally in the flow
           - mx-auto: Centers it
           - -mt-16: Pulls it up to overlap the top of the card slightly
           
           DESKTOP STRATEGY (lg:):
           - absolute: Restores floating behavior
           - top-0: Resets vertical position
           - variant logic: Applies left/right positioning only on desktop
        */}
        <div
          className={`
            relative z-20 mx-auto -mb-16
            lg:absolute lg:mb-0 lg:top-0 lg:-translate-y-1/4
            ${
              isLeft
                ? "lg:left-0 lg:-translate-x-1/4"
                : "lg:right-0 lg:translate-x-1/4"
            }
          `}
        >
          <div className="w-24 h-24 lg:w-32 lg:h-32 rounded-full overflow-hidden border-2 border-purple-400 bg-white shadow-lg">
            <img
              src="/tikkaMasala.webp" // Ensure path starts with /
              alt="Customer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* --- CARD CONTENT --- */}
        {/* - w-full: Fits mobile screen
           - h-auto: Grows with text on mobile
           - lg:w-[552px]: Restores fixed width on desktop
           - lg:h-[296px]: Restores fixed height on desktop
        */}
        <div className="relative flex flex-col justify-center backdrop-blur-lg bg-white/50 rounded-[30px] lg:rounded-[45px] border border-purple-400 p-6 lg:p-8 shadow-[0px_20px_35px_0px_rgba(119,119,119,0.25)] w-full lg:w-[552px] h-auto lg:h-[296px] pt-20 lg:pt-8">
          {/* Quote Mark: Smaller on mobile */}
          <p className="flex justify-center text-[48px] lg:text-[64px] font-bold text-[#8A38F5] leading-none mb-2 lg:mb-[-10px]">
            "
          </p>

          {/* Text: Smaller on mobile */}
          <p className="text-[18px] lg:text-[24px] font-normal text-black leading-relaxed mb-4 text-center">
            Tix is definitely my go to Ticketing platform, it's so easy to use
            and by far the best one out there at the moment
          </p>

          <p className="text-[14px] lg:text-[16px] text-black text-center font-light">
            A satisfied customer
          </p>
        </div>
      </div>
    </div>
  );
};

export default TestimonyCard;
