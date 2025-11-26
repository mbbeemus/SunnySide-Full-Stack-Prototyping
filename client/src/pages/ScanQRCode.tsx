import { Link } from "wouter";

export const ScanQRCode = (): JSX.Element => {
  return (
    <div className="bg-white relative w-full min-h-screen flex flex-col">
      {/* Back button */}
      <Link href="/">
        <button className="absolute left-[26px] size-[41px] top-[22px] cursor-pointer z-20 bg-[#f5f5f5] border-0 rounded-full flex items-center justify-center hover:bg-[#e5e5e5] transition-colors shadow-md">
          <svg className="w-[14px] h-[14px] text-[#1E1E1E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="15 19 8 12 15 5"></polyline>
          </svg>
        </button>
      </Link>

      {/* Main content */}
      <div className="flex flex-col items-center justify-center flex-1 px-[30px] pt-[80px]">
        {/* Title */}
        <h1 className="[font-family:'Afacad',Helvetica] font-bold text-[#7a3628] text-[40px] text-center mb-[30px]">
          Scan QR Code
        </h1>

        {/* QR Scanner placeholder area */}
        <div className="w-[280px] h-[280px] border-4 border-dashed border-[#B16019] rounded-[20px] flex items-center justify-center mb-[40px]">
          <svg className="w-[80px] h-[80px] text-[#B16019]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="3" y="3" width="7" height="7" rx="1" />
            <rect x="14" y="3" width="7" height="7" rx="1" />
            <rect x="3" y="14" width="7" height="7" rx="1" />
            <rect x="14" y="14" width="7" height="7" rx="1" />
          </svg>
        </div>

        {/* Instructions */}
        <div className="text-center max-w-[320px]">
          <h2 className="[font-family:'Hanken_Grotesk',Helvetica] font-semibold text-black text-[22px] mb-[15px]">
            How to Scan
          </h2>
          <ol className="[font-family:'Hanken_Grotesk',Helvetica] font-light text-black text-[16px] text-left list-decimal pl-[20px] space-y-[12px]">
            <li>Find a QR code on any plant sign around campus</li>
            <li>Position the QR code within the frame above</li>
            <li>Hold steady and the app will automatically scan</li>
            <li>You'll be taken to that plant's information page</li>
          </ol>
        </div>
      </div>
    </div>
  );
};
