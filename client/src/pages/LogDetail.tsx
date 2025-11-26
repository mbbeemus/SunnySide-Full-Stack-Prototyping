import { useState, useEffect } from "react";
import { Link, useParams } from "wouter";

interface PlantLog {
  id: string;
  image: string;
  description: string;
  dateTime: string;
}

export const LogDetail = (): JSX.Element => {
  const params = useParams();
  const logId = params.id as string;
  const [log, setLog] = useState<PlantLog | null>(null);

  useEffect(() => {
    const savedLogs = localStorage.getItem("plantLogs");
    if (savedLogs) {
      const logs: PlantLog[] = JSON.parse(savedLogs);
      const foundLog = logs.find((l) => l.id === logId);
      if (foundLog) {
        setLog(foundLog);
      }
    }
  }, [logId]);

  if (!log) {
    return (
      <div className="bg-white relative w-full min-h-screen flex flex-col items-center justify-center">
        <h1 className="[font-family:'Hanken_Grotesk',Helvetica] font-bold text-[#7a3628] text-[24px] mb-[20px]">
          Log Not Found
        </h1>
        <Link href="/log">
          <button className="bg-[#99AAB1] hover:bg-[#7a8a92] transition-colors rounded-[15px] px-[30px] py-[12px] cursor-pointer border-0">
            <span className="[font-family:'Hanken_Grotesk',Helvetica] font-light text-white text-[16px]">
              Back to Logs
            </span>
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white relative w-full min-h-screen flex flex-col">
      {/* Back button */}
      <Link href="/log">
        <button className="absolute left-[26px] size-[41px] top-[22px] cursor-pointer z-20 bg-[#f5f5f5] border-0 rounded-full flex items-center justify-center hover:bg-[#e5e5e5] transition-colors shadow-md">
          <svg className="w-[14px] h-[14px] text-[#1E1E1E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="15 19 8 12 15 5"></polyline>
          </svg>
        </button>
      </Link>

      {/* Title */}
      <h1 className="[font-family:'Afacad',Helvetica] font-bold text-[#7a3628] text-[32px] text-center pt-[80px] mb-[10px] px-[20px]">
        Plant Log
      </h1>

      {/* Date/Time */}
      <p className="[font-family:'Hanken_Grotesk',Helvetica] font-light text-[#666] text-[14px] text-center mb-[25px]">
        {log.dateTime}
      </p>

      {/* Full Image */}
      {log.image && (
        <div className="mx-[20px] mb-[25px]">
          <img
            src={log.image}
            alt="Plant"
            className="w-full h-auto max-h-[400px] object-contain rounded-[15px] bg-[#f5f5f5]"
          />
        </div>
      )}

      {/* Description */}
      <div className="mx-[20px] mb-[30px]">
        <h2 className="[font-family:'Hanken_Grotesk',Helvetica] font-semibold text-black text-[18px] mb-[10px]">
          Description
        </h2>
        <p className="[font-family:'Hanken_Grotesk',Helvetica] font-light text-black text-[16px] leading-relaxed">
          {log.description}
        </p>
      </div>

      {/* Back to Logs Button */}
      <div className="mx-[20px] mb-[30px]">
        <Link href="/log">
          <button className="w-full bg-[#99AAB1] hover:bg-[#7a8a92] transition-colors rounded-[15px] py-[14px] cursor-pointer border-0">
            <span className="[font-family:'Hanken_Grotesk',Helvetica] font-light text-white text-[16px]">
              Back to All Logs
            </span>
          </button>
        </Link>
      </div>
    </div>
  );
};
