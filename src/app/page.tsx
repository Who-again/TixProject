import GradientCirclesBlue from "../components/ui/gradientCirclesB";
import GradientCirclesPurple from "../components/ui/gradientCirclesP";
import { Button } from "../components/ui/button";
import Link from "next/link";

export default function MainPage() {
  return (
    <>
      {/* Hero */}
      <div className="min-h-screen flex flex-col">
        <section className="flex-1 relative overflow-hidden">
          <div className="absolute inset-0">
            <GradientCirclesBlue />
            <GradientCirclesPurple />
          </div>

          <div className="relative z-10 flex flex-row items-center justify-between px-50 py-30">
            <div className="flex flex-col">
              <h1 className="text-[48px] text-black font-semibold">
                Tix Is the{" "}
                <span className="bg-gradient-to-b from-[#71C8FF] to-[#7F1CFF] bg-clip-text text-transparent">
                  #1
                </span>{" "}
                ___
              </h1>
              <h1 className="text-[48px] text-black font-semibold">
                Ticketing Platform To
              </h1>
              <h1 className="text-[48px] text-black font-semibold">
                <span className="bg-gradient-to-b from-[#71C8FF] to-[#7F1CFF] bg-clip-text text-transparent">
                  Sell Tickets Online
                </span>
              </h1>
              <h2 className="text-[24px] text-black font-medium">
                Sell tickets for your events
              </h2>
              <h2 className="text-[24px] text-black font-medium">
                at an unbelievably affordable price
              </h2>
              <div className="relative z-10 flex flex-row items-center gap-10 mt-8">
                <Button asChild size="lg" variant="fill">
                  <Link href="/signup" className="text-white">
                    Join us
                  </Link>
                </Button>
                <Button asChild size="lg" variant="transparent">
                  <Link href="/Tickets" className="text-black">
                    Buy tickets
                  </Link>
                </Button>
              </div>
            </div>
            <div className="flex-shrink-0">
              <img
                src="/TixSoftware.png"
                alt="Tix software interface"
                className="w-[750px] h-[536px] object-contain"
              />
            </div>
          </div>
        </section>
      </div>

      {/* Middle section */}
      <div className="bg-[#FCF6FF] z-10 flex flex-col items-center justify-center w-full h-[2000px] relative">
        <section className="">
          <div className="z-10 -mt-[600px] mb-[1100px] w-[1486px] h-[507px] relative rounded-[45px]">
            <div className="w-[1486px] h-[507px] left-0 top-0 absolute bg-white/50 rounded-[45px] shadow-[0px_20px_35px_0px_rgba(119,119,119,0.25)] border border-purple-400 backdrop-blur-lg" />
            <div className="left-[429px] top-[59px] absolute justify-start">
              <span className="text-black text-6xl font-semibold font-['Montserrat']">
                Next-Gen{" "}
              </span>
              <span className="text-[#b794f4] text-6xl font-semibold font-['Montserrat']">
                Ticketing
              </span>
            </div>
            <div className="left-[106px] top-[240px] absolute text-center justify-start text-black text-3xl font-normal font-['Montserrat']">
              With Tix, you unlock a powerful online ticketing system built to
              scale your events.
              <br />
              Our flexible ticket shops adapt to your needs,
              <br />
              giving you full control of the customer journey so
              <br />
              you can turn clicks into sales seamlessly.
            </div>
          </div>
        </section>
        <h1 className="text-[48px] text-black font-bold absolute top-[450px]">
          Sell tickets online with <span className="text-[#b794f4]">Tix</span>
        </h1>

        {/* Images in middle section idk what to call it */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="relative w-full h-full pointer-events-auto">
            <div className="absolute top-[600px] left-[100px] flex flex-row gap-10 z-20">
              <img
                src="/blastMajor.webp"
                alt="BlastMajorPicture"
                className="w-[750px] h-[536px] object-contain object-cover rounded-[30px]"
              />
              <div className="flex flex-col">
                <h1 className="text-[52px] text-black font-semibold">
                  The best Product
                  <br />
                  <h2 className="font-light text-[24px] mt-4">
                    Tix is the leading platform for event-organizers.
                    <br />
                    From a small concert, to filling a stadium,
                    <br />
                    We got you covered.
                  </h2>
                </h1>
                <Button asChild size="lg" variant="transparent" className="mt-6">
                  <Link href="/more" className="text-black">
                  Learn more
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
