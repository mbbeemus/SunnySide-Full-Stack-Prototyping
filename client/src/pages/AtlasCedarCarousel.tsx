import { Link } from "wouter";

export const AtlasCedarCarousel = (): JSX.Element => {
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
      <div className="absolute h-[852px] left-[-49px] top-0 w-[500px]">
        <img
          alt="Atlas Cedar Tree"
          className="absolute inset-0 max-w-none object-center object-cover pointer-events-none size-full"
          src="/figmaAssets/atlas-cedar-carousel.jpg"
        />
      </div>

      {/* Back button with circle background */}
      <Link href="/" data-testid="back-to-list-button">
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

      {/* White rounded bottom section */}
      <div className="absolute bg-white h-[20px] left-0 rounded-t-[25px] top-[852px] w-[393px]" />

      {/* Title */}
      <h1 className="absolute [font-family:'Hanken_Grotesk',Helvetica] font-extrabold h-[81px] leading-normal left-[18px] text-[40px] text-white top-[613px] w-[336px] whitespace-pre-wrap" data-testid="plant-title">
        <span>ATLAS CEDAR- </span>
        <span className="italic">Cedrus Atlantica</span>
      </h1>

      {/* Learn More Button */}
      <Link href="/atlas-cedar">
        <button className="absolute bg-[#b16019] h-[46px] left-[108px] rounded-[30px] top-[745px] w-[177px] cursor-pointer hover:bg-[#9a5316] transition-colors" data-testid="button-learn-more">
          <span className="[font-family:'Hanken_Grotesk',Helvetica] font-extralight text-[24px] text-white">
            Learn More
          </span>
        </button>
      </Link>

      {/* Carousel indicators */}
      <div className="absolute flex gap-[8px] left-[159px] top-[819px]" data-testid="carousel-indicators">
        <div className="size-[13px]" data-testid="carousel-indicator-1-active">
          <img
            alt="Active indicator"
            className="block max-w-none size-full"
            src="/figmaAssets/ellipse-active.png"
          />
        </div>
        <div className="size-[13px]" data-testid="carousel-indicator-2">
          <img
            alt="Inactive indicator"
            className="block max-w-none size-full"
            src="/figmaAssets/ellipse-inactive.png"
          />
        </div>
        <div className="size-[13px]" data-testid="carousel-indicator-3">
          <img
            alt="Inactive indicator"
            className="block max-w-none size-full"
            src="/figmaAssets/ellipse-inactive.png"
          />
        </div>
        <div className="size-[13px]" data-testid="carousel-indicator-4">
          <img
            alt="Inactive indicator"
            className="block max-w-none size-full"
            src="/figmaAssets/ellipse-inactive.png"
          />
        </div>
      </div>

      {/* Right arrow navigation */}
      <Link href="/atlas-cedar" data-testid="carousel-next-button">
        <div className="absolute left-[326px] top-[352px] size-[74px] cursor-pointer flex items-center justify-center">
          <img
            alt="Next"
            className="block max-w-none size-[74px] rotate-90"
            src="/figmaAssets/keyboard-arrow.png"
          />
        </div>
      </Link>

      {/* Left arrow navigation */}
      <div className="absolute left-[2px] top-[352px] size-[74px] cursor-pointer flex items-center justify-center" data-testid="carousel-previous-button">
        <img
          alt="Previous"
          className="block max-w-none size-[74px] rotate-90 scale-y-[-1]"
          src="/figmaAssets/keyboard-arrow.png"
        />
      </div>
    </div>
  );
};
