import Carousel from "@/components/carousel";
import TicketsPage from "./ticketPage/page";
import GradientCirclesBlue from "../components/ui/gradientCirclesB";
import GradientCirclesPurple from "../components/ui/gradientCirclesP";
import { Button } from "../components/ui/button";
import TestimonyCard from "../components/blurGlass";
import Link from "next/link";

export default function MainPage() {
  return (
    <>
      {/* --- HERO SECTION --- */}
      <div className="min-h-screen flex flex-col">
        <section className="flex-1 relative overflow-hidden">
          <div className="absolute inset-0">
            <GradientCirclesBlue />
            <GradientCirclesPurple />
          </div>

          {/* MOBILE: flex-col, px-6, py-10
            DESKTOP (lg): Restored your original flex-row, px-50, py-30 
          */}
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between px-6 py-10 lg:px-50 lg:py-30 gap-10 lg:gap-0">
            <div className="flex flex-col text-center lg:text-left">
              {/* Scaled Text: 36px mobile -> 48px desktop */}
              <h1 className="text-[36px] lg:text-[48px] text-black font-semibold">
                Tix Is the{" "}
                <span className="bg-gradient-to-b from-[#71C8FF] to-[#7F1CFF] bg-clip-text text-transparent">
                  #1
                </span>{" "}
                ___
              </h1>
              <h1 className="text-[36px] lg:text-[48px] text-black font-semibold">
                Ticketing Platform To
              </h1>
              <h1 className="text-[36px] lg:text-[48px] text-black font-semibold">
                <span className="bg-gradient-to-b from-[#71C8FF] to-[#7F1CFF] bg-clip-text text-transparent">
                  Sell Tickets Online
                </span>
              </h1>

              <h2 className="text-[18px] lg:text-[24px] text-black font-medium mt-4 lg:mt-0">
                Sell tickets for your events
              </h2>
              <h2 className="text-[18px] lg:text-[24px] text-black font-medium">
                at an unbelievably affordable price
              </h2>

              {/* Buttons */}
              <div className="relative z-10 flex flex-col sm:flex-row items-center gap-4 lg:gap-10 mt-8 justify-center lg:justify-start w-full">
                <Button
                  asChild
                  size="lg"
                  variant="fill"
                  className="w-full min-w-52 sm:w-auto"
                >
                  <Link href="/signup" className="text-white">
                    Join us
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="transparent"
                  className="w-full min-w-52 sm:w-auto"
                >
                  <Link href="/ticketPage" className="text-black">
                    Buy tickets
                  </Link>
                </Button>
              </div>
            </div>

            {/* Image: w-full on mobile, fixed width on desktop */}
            <div className="flex-shrink-0 w-full lg:w-auto">
              <img
                src="/TixSoftware.png"
                alt="Tix software interface"
                className="w-full h-auto lg:w-[750px] lg:h-[536px] object-contain"
              />
            </div>
          </div>
        </section>
      </div>

      {/* --- MIDDLE SECTION --- */}
      {/* MOBILE: h-auto (grows with content) 
        DESKTOP: Restored fixed h-[2200px] 
      */}
      <div className="bg-[#FCF6FF] z-10 flex flex-col items-center justify-start lg:justify-center w-full min-h-screen lg:h-[2200px] relative overflow-hidden lg:overflow-visible py-10 lg:py-0">
        <section className="w-full flex justify-center px-4">
          {/* GLASS CARD
            MOBILE: relative, w-full, standard margins
            DESKTOP: Restored absolute, fixed width, negative margin 
          */}
          <div className="relative lg:absolute z-10 mt-0 lg:-mt-[600px] w-full lg:w-[1486px] min-h-[400px] lg:h-[507px] rounded-[45px]">
            {/* Background layer */}
            <div className="absolute inset-0 bg-white/50 rounded-[45px] shadow-[0px_20px_35px_0px_rgba(119,119,119,0.25)] border border-purple-400 backdrop-blur-lg" />

            {/* Content Container */}
            <div className="relative p-8 lg:p-0 h-full flex flex-col lg:block items-center lg:items-start text-center lg:text-center gap-6 lg:gap-0">
              <div className="lg:left-[429px] lg:top-[59px] lg:absolute">
                <span className="text-black text-4xl lg:text-6xl font-semibold font-['Montserrat'] block lg:inline">
                  Next-Gen{" "}
                </span>
                <span className="text-[#b794f4] text-4xl lg:text-6xl font-semibold font-['Montserrat'] block lg:inline">
                  Ticketing
                </span>
              </div>
              <div className="lg:left-[106px] lg:top-[240px] lg:absolute text-black text-lg lg:text-3xl font-normal font-['Montserrat']">
                With Tix, you unlock a powerful online ticketing system built to
                scale your events.
                <br className="hidden lg:block" />
                Our flexible ticket shops adapt to your needs,
                <br className="hidden lg:block" />
                giving you full control of the customer journey so
                <br className="hidden lg:block" />
                you can turn clicks into sales seamlessly.
              </div>
            </div>
          </div>
        </section>

        {/* Header Text */}
        {/* MOBILE: relative, mt-10. DESKTOP: absolute, top-[450px] */}
        <h1 className="text-[32px] lg:text-[48px] text-black font-bold relative lg:absolute lg:top-[450px] mt-10 lg:mt-0 text-center px-4">
          Sell tickets online with <span className="text-[#b794f4]">Tix</span>
        </h1>

        {/* --- IMAGES SECTION --- */}
        <div className="relative w-full mt-10 lg:mt-[50px] px-4 lg:px-0">
          {/* Row 1 */}
          <div className="flex flex-col lg:flex-row gap-10 lg:px-[100px] mb-10 lg:mb-32 items-center">
            <img
              src="/blastMajor.webp"
              alt="BlastMajorPicture"
              className="w-full lg:w-[750px] h-auto lg:h-[536px] object-cover rounded-[30px] shadow-[0px_20px_35px_0px_rgba(0,0,0,0.3)]"
            />
            <div className="flex flex-col text-center lg:text-left">
              <h1 className="text-[36px] lg:text-[52px] text-black font-semibold">
                The best Product
                <br />
                <span className="font-light text-[18px] lg:text-[24px] mt-4 leading-normal block max-w-full lg:max-w-[600px]">
                  Tix is the leading platform for event-organizers.
                  <br />
                  From a small concert, to filling a stadium,
                  <br />
                  We got you covered.
                </span>
              </h1>
              <div className="flex justify-center lg:justify-start">
                <Button
                  asChild
                  size="lg"
                  variant="transparent"
                  className="mt-6"
                >
                  <Link href="/more" className="text-black">
                    Learn more
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          {/* Row 2 */}
          {/* flex-col-reverse ensures text is above price card on mobile, or swap if you prefer */}
          <div className="flex flex-col-reverse lg:flex-row gap-10 lg:px-[100px] justify-end mt-10 lg:mt-32 items-center">
            <div className="flex flex-col items-center lg:items-end text-center lg:text-right">
              <h1 className="text-[36px] lg:text-[52px] text-black font-semibold">
                At the best price
                <br />
                <span className="font-light text-[18px] lg:text-[24px] mt-4 leading-normal block max-w-full lg:max-w-[600px]">
                  Event organizers use Tix to save thousands of dollars to high
                  ticketing fees.
                  <br />
                  With clear and no hidden fees, Tix pricing is simple and
                  affordable.
                  <br />
                  Starting at 20¢ per-ticket sold, you can be rest assured that
                  your events will be Profitable.
                </span>
              </h1>
              <Button asChild size="lg" variant="transparent" className="mt-6">
                <Link href="/more" className="text-black">
                  Learn more
                </Link>
              </Button>
            </div>

            {/* Price Box */}
            <div className="rounded-[30px] w-full lg:w-[750px] h-[300px] lg:h-[536px] bg-gradient-to-tr from-[#A82FFC] to-[#8A38F5] flex flex-col justify-center items-center shadow-2xl">
              <h1 className="font-semibold text-[100px] lg:text-[164px] text-white leading-none">
                20¢
              </h1>
              <h2 className="font-semibold text-[24px] lg:text-[36px] text-white">
                per ticket
              </h2>
            </div>
          </div>
        </div>
      </div>

      {/* --- REVIEW SECTION --- */}
      <section className="w-full min-h-screen lg:h-[1600px] flex flex-col items-center justify-start lg:justify-center relative py-10 lg:py-0 px-4">
        {/* Rating Card (Top Center) */}
        <div className="w-full lg:w-[1486px] min-h-[253px] flex flex-col z-10 relative bg-white/50 shadow-[0px_20px_35px_0px_rgba(119,119,119,0.25)] border border-purple-400 backdrop-blur-lg p-4 item-center justify-center rounded-none lg:rounded-none lg:mb-20">
          <h1 className="text-[36px] lg:text-[48px] text-black font-semibold mx-auto lg:max-h-[64px]">
            Rated
          </h1>
          <img
            src="/trustStar.svg"
            alt="TrustPilot Logo"
            className="h-[32px] lg:h-[48px] w-auto mx-auto"
          />
          <div className="flex flex-row mx-auto items-center justify-center gap-2 mt-2">
            <h1 className="text-[24px] lg:text-[32px] text-black font-semibold mx-auto lg:max-h-[64px]">
              On
            </h1>
            <img
              src="/trustpilotLogo.svg"
              alt="TrustPilot Logo"
              className="h-[24px] lg:h-[32px] w-auto mx-auto"
            />
          </div>
          <h1 className="text-[18px] lg:text-[24px] text-black font-light mx-auto lg:max-h-[64px] mt-4">
            "Excellent"
          </h1>
        </div>

        {/* --- TESTIMONIALS CONTAINER --- */}
        {/* We use a max-width container to align items within */}
        <div className="w-full max-w-[1486px] flex flex-col gap-10 lg:gap-0 mt-10 lg:mt-0">
          {/* CARD 1: TOP (Right Side) */}
          {/* Mobile: justify-center (Center) | Desktop: justify-end (Right) */}
          <div className="flex w-full justify-center lg:justify-end lg:pr-20">
            <TestimonyCard variant="right" />
          </div>

          {/* CARD 2: BOTTOM (Left Side) */}
          {/* Mobile: justify-center (Center) | Desktop: justify-start (Left) */}
          <div className="flex w-full justify-center lg:justify-start lg:pl-20">
            <TestimonyCard variant="left" />
          </div>
        </div>
      </section>

      {/* --- FINAL SECTION --- */}
      <section className="w-full min-h-screen lg:h-[1200px] flex flex-col items-center justify-center relative bg-gradient-to-b from-[#FFFFF] to-[#BE8CFF40] py-10 lg:py-0">
        <h1 className="text-[32px] lg:text-[48px] text-black font-semibold mb-6 text-center text-shadow-[0px_4px_4px_rgba(0,0,0,0.25)]">
          Tix has helped event organizers make
          <br />
          <span className="text-[48px] lg:text-[64px] font-bold text-[#b794f4] mb-6 block lg:inline">
            $25+ Million
          </span>{" "}
          in revenues
        </h1>

        <div className="w-full">
          <Carousel />
        </div>

        <div className="text-center mt-10">
          <h1 className="text-[32px] lg:text-[48px] text-black font-semibold mb-6 text-center text-shadow-[0px_4px_4px_rgba(0,0,0,0.25)] gap-6">
            Easy to use, Liked by many, and{" "}
            <span className="text-[32px] lg:text-[48px] font-semibold text-[#b794f4] mb-6 block lg:inline">
              Trusted
            </span>{" "}
            by many
            <br />
            <p className="text-[24px] lg:text-[32px] text-black font-semibold mb-6 text-center text-shadow-[0px_4px_4px_rgba(0,0,0,0.25)] mt-6">
              what are you waiting for?
            </p>
            <span className="text-[32px] lg:text-[48px] text-[#b794f4] font-semibold mb-6 text-center text-shadow-[0px_4px_4px_rgba(0,0,0,0.25)] block">
              Join us today!
            </span>
          </h1>
          <Button asChild size="lg" variant="fill">
            <Link href="/signup" className="text-white">
              Join us
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
