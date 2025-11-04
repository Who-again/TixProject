export default function Footer() {
    return (
        <div className="w-full border-t py-12 px-12 flex items-center justify-center bg-[#1D092C] text-[#BE8CFF]">
            <div className="container mx-auto flex items-center justify-between px-12 py-2 min-h-f font-light">
                <div className="flex flex-col gap-4 font-light text-[22px]">
                    <img src="/TixLogo.png" alt="Tix Logo" className="h-15 w-15"/>
                    <h1 className="w-70 justify-left">Tix is a ticketing platform that helps organizations as such to manage and sell tickets professionally.</h1>
                </div>
            <div className="py-auto font-semibold text-[22px] mx-auto flex flex-row gap-20">
                <div>
                    <h1>Features</h1>
                    <p className="font-light">Text here</p>
                    <p className="font-light">Text here</p>
                    <p className="font-light">Text here</p>
                    <p className="font-light">Text here</p>
                    <p className="font-light">Text here</p>
                    <p className="font-light">Text here</p>
                </div>
                <div>
                    <h1>Industries</h1>
                    <p className="font-light">Text here</p>
                    <p className="font-light">Text here</p>
                    <p className="font-light">Text here</p>
                    <p className="font-light">Text here</p>
                    <p className="font-light">Text here</p>
                    <p className="font-light">Text here</p>
                </div>
                <div>
                    <h1>Payment</h1>
                </div>
                <div>
                    <a href ="contactus" className="font-light">Contact us</a>
                </div>
                </div>
            </div>
        </div>
    );
}