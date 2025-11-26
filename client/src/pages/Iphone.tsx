import React from "react";
import { Link } from "wouter";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { plants } from "../../../shared/plantData";

export const Iphone = (): JSX.Element => {
  return (
    <div className="bg-white overflow-hidden w-full min-w-[393px] min-h-[1059px] flex flex-col relative pb-[100px]">
      <header className="pt-[71px] px-[13px] pb-8">
        <h1 className="w-full [font-family:'Afacad',Helvetica] font-bold text-[#7a3628] text-[64px] text-center tracking-[0] leading-[50px]">
          Sunnyside Nature Tour
        </h1>
        <p className="mt-[30px] mx-auto w-[330px] [font-family:'Hanken_Grotesk',Helvetica] font-extralight text-black text-2xl text-center tracking-[0] leading-[normal]">
          Explore the beautiful nature on Sunnyside&apos;s Campus.
        </p>
      </header>

      <main className="flex flex-col px-[27px] mt-[30px]">
        {plants.map((plant, index) => (
          <React.Fragment key={plant.id}>
            <Link href={`/plant/${plant.slug}`}>
              <button className="w-full text-left flex gap-[23px] items-start py-0 bg-transparent border-0 cursor-pointer hover:opacity-75 transition-opacity">
                <img
                  className="w-[86px] h-[86px] rounded-[15px] object-cover flex-shrink-0"
                  alt={plant.commonName}
                  src={plant.image}
                />

                <div className="flex flex-col gap-[7px] flex-1 pt-0">
                  <h2 className="[font-family:'Hanken_Grotesk',Helvetica] font-normal text-black text-2xl tracking-[0] leading-[normal]">
                    {plant.commonName}
                  </h2>

                  <p className="[font-family:'Hanken_Grotesk',Helvetica] font-thin italic text-black text-base tracking-[0] leading-[normal]">
                    {plant.scientificName}
                  </p>

                  <Badge className="w-fit h-[23px] bg-[#cec36a] hover:bg-[#cec36a] rounded-[5px] px-[15px] border-0">
                    <span className="[font-family:'Hanken_Grotesk',Helvetica] font-light text-white text-[13px] tracking-[0] leading-[normal]">
                      {plant.badge}
                    </span>
                  </Badge>
                </div>
              </button>
            </Link>

            {index < plants.length - 1 && (
              <Separator className="my-[17px] bg-black/20" />
            )}
          </React.Fragment>
        ))}
      </main>

      {/* Bottom sticky buttons */}
      <div className="fixed bottom-0 left-0 right-0 bg-white w-full min-w-[393px] px-[20px] py-[15px] flex gap-[15px]">
        <Link href="/scan" className="flex-1">
          <button className="w-full bg-[#B16019] hover:bg-[#9a5316] transition-colors rounded-[15px] py-[12px] cursor-pointer border-0">
            <span className="[font-family:'Hanken_Grotesk',Helvetica] font-light text-white text-[16px] tracking-[0]">
              Scan QR Code
            </span>
          </button>
        </Link>
        <Link href="/log" className="flex-1">
          <button className="w-full bg-[#99AAB1] hover:bg-[#7a8a92] transition-colors rounded-[15px] py-[12px] cursor-pointer border-0">
            <span className="[font-family:'Hanken_Grotesk',Helvetica] font-light text-white text-[16px] tracking-[0]">
              Log Plants
            </span>
          </button>
        </Link>
      </div>
    </div>
  );
};
