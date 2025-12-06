export default function Footer() {
  return (
    <div className="w-full py-12 px-6 lg:px-12 flex items-center justify-center bg-[#1D092C] text-[#BE8CFF]">
      <div className="container mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between px-4 lg:px-12 py-2 min-h-f font-light gap-12 lg:gap-0">
        <div className="flex flex-col gap-4 font-light text-[22px] w-full lg:w-auto">
          <img src="/TixLogo.png" alt="Tix Logo" className="h-15 w-15" />
          <h1 className="w-full lg:w-[280px] text-left">
            Tix is a ticketing platform that helps organizations as such to
            manage and sell tickets professionally.
          </h1>
        </div>
        <div className="py-auto font-semibold text-[22px] w-full lg:w-auto flex flex-col md:flex-row gap-10 lg:gap-20">
          <div className="flex flex-col gap-2">
            <h1>Features</h1>
            <p className="font-light">Text here</p>
            <p className="font-light">Text here</p>
            <p className="font-light">Text here</p>
            <p className="font-light">Text here</p>
            <p className="font-light">Text here</p>
            <p className="font-light">Text here</p>
          </div>
          <div className="flex flex-col gap-2">
            <h1>Industries</h1>
            <p className="font-light">Text here</p>
            <p className="font-light">Text here</p>
            <p className="font-light">Text here</p>
            <p className="font-light">Text here</p>
            <p className="font-light">Text here</p>
            <p className="font-light">Text here</p>
          </div>
          <div className="flex flex-col gap-2">
            <h1>Payment</h1>
          </div>
          <div className="flex flex-col gap-2">
            <a href="contactus" className="font-light">
              Contact us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
