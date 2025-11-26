import { Link } from "wouter";

export const AtlasCedarDetail = (): JSX.Element => {
  return (
    <div className="bg-white relative w-full min-w-[393px] h-[872px] overflow-hidden">
      {/* Background image */}
      <div className="absolute h-[562px] left-0 top-0 w-[393px]">
        <img
          alt=""
          className="absolute inset-0 max-w-none object-center object-cover pointer-events-none size-full"
          src="/figmaAssets/atlas-cedar-carousel.jpg"
        />
      </div>

      {/* Tree image overlay */}
      <div className="absolute h-[852px] left-[-61px] top-0 w-[500px]">
        <img
          alt="Atlas Cedar Tree"
          className="absolute inset-0 max-w-none object-center object-cover pointer-events-none size-full"
          src="/figmaAssets/atlas-cedar-carousel.jpg"
        />
      </div>

      {/* Back button with circle background */}
      <Link href="/carousel" data-testid="back-to-carousel-button">
        <div className="absolute left-[26px] size-[41px] top-[22px] cursor-pointer">
          <img
            alt="Back button background"
            className="block max-w-none size-full"
            src="/figmaAssets/back-circle.png"
          />
          <div className="absolute left-[7px] top-[8px] size-[27px]">
            <img
              alt="Back arrow"
              className="block max-w-none size-full transform rotate-180 scale-y-[-1]"
              src="/figmaAssets/arrow-icon.svg"
            />
          </div>
        </div>
      </Link>

      {/* White rounded content section */}
      <div className="absolute bg-white h-[683px] left-0 rounded-t-[25px] top-[189px] w-[393px]" />

      {/* Title */}
      <h1 className="absolute [font-family:'Hanken_Grotesk',Helvetica] font-extrabold h-[81px] leading-normal left-[26px] text-[40px] text-[#7a3628] top-[227px] w-[336px] whitespace-pre-wrap z-10" data-testid="plant-detail-title">
        <span>ATLAS CEDAR- </span>
        <span className="italic">Cedrus Atlantica</span>
      </h1>

      {/* Volume/Audio button */}
      <button className="absolute left-[342px] top-[199px] size-[40px] z-10 cursor-pointer bg-transparent border-0" data-testid="audio-play-button">
        <img
          alt="Play audio"
          className="block max-w-none size-full"
          src="/figmaAssets/volume-icon.svg"
        />
      </button>

      {/* Description text */}
      <div className="absolute [font-family:'Hanken_Grotesk',Helvetica] font-light h-[408px] leading-normal left-[20px] text-[15px] text-black top-[358px] w-[354px] z-10" data-testid="plant-description">
        <p className="mb-4">
          The Atlas cedar (Cedrus atlantica) is a striking ornamental tree native to the Atlas Mountains of Morocco. Recognized for its 1–2-inch needles and sizeable 6–10-inch cones, it is often planted in landscapes for its graceful form and evergreen foliage. Though not native to the United States, it has become a popular choice for parks, estates, and other cultivated spaces due to its durability and visual appeal.
        </p>
        <p>
          Beyond its aesthetic value, the Atlas cedar has practical uses as well. Its wood is valued for timber, contributing to its long-standing significance in regions where it grows naturally. One famous example of its cultural presence is the Atlas cedar planted on the White House lawn, which once served as the support tree for Amy Carter's treehouse—highlighting both its strength and its place in American landscape history.
        </p>
      </div>

      {/* View More Button */}
      <Link href="/">
        <button className="absolute bg-[#b16019] h-[46px] left-[53px] rounded-[30px] top-[755px] w-[272px] z-10 cursor-pointer hover:bg-[#9a5316] transition-colors" data-testid="button-view-more">
          <span className="[font-family:'Hanken_Grotesk',Helvetica] font-extralight text-[20px] text-white">
            View More Trees and Plants
          </span>
        </button>
      </Link>
    </div>
  );
};
