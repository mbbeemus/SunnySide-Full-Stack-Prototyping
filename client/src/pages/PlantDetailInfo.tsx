import { Link, useParams } from "wouter";
import { getPlantBySlug } from "../../../shared/plantData";

export const PlantDetailInfo = (): JSX.Element => {
  const params = useParams();
  const slug = params.slug as string;
  const plant = getPlantBySlug(slug);

  if (!plant) {
    return (
      <div className="bg-white relative w-full min-w-[393px] h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-[40px] font-bold text-[#7a3628] mb-4">
            Plant Not Found
          </h1>
          <Link href="/">
            <button className="bg-[#b16019] h-[46px] rounded-[30px] px-8 cursor-pointer hover:bg-[#9a5316] transition-colors">
              <span className="[font-family:'Hanken_Grotesk',Helvetica] font-extralight text-[20px] text-white">
                Back to Plants
              </span>
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white relative w-full min-w-[393px] h-[872px] overflow-hidden">
      {/* Background image */}
      <div className="absolute h-[562px] left-0 top-0 w-[393px]">
        <img
          alt=""
          className="absolute inset-0 max-w-none object-center object-cover pointer-events-none size-full"
          src={plant.image}
        />
      </div>

      {/* Tree image overlay */}
      <div className="absolute h-[852px] left-[-61px] top-0 w-[500px]">
        <img
          alt={plant.commonName}
          className="absolute inset-0 max-w-none object-center object-cover pointer-events-none size-full"
          src={plant.image}
        />
      </div>

      {/* Back button with circle background */}
      <Link href={`/plant/${plant.slug}`}>
        <div className="absolute left-[26px] size-[41px] top-[22px] cursor-pointer z-20">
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
      <h1 className="absolute [font-family:'Hanken_Grotesk',Helvetica] font-extrabold h-auto leading-normal left-[26px] text-[40px] text-[#7a3628] top-[227px] w-[336px] whitespace-pre-wrap z-10">
        <span>{plant.commonName.toUpperCase()}- </span>
        <span className="italic">{plant.scientificName}</span>
      </h1>

      {/* Volume/Audio button */}
      <button className="absolute left-[342px] top-[199px] size-[40px] z-10 cursor-pointer bg-transparent border-0">
        <img
          alt="Play audio"
          className="block max-w-none size-full"
          src="/figmaAssets/volume-icon.svg"
        />
      </button>

      {/* Description text */}
      <div className="absolute [font-family:'Hanken_Grotesk',Helvetica] font-light h-[408px] leading-normal left-[20px] text-[15px] text-black top-[358px] w-[354px] z-10 overflow-y-auto">
        {plant.description.split("\n\n").map((paragraph, index) => (
          <p key={index} className="mb-4">
            {paragraph}
          </p>
        ))}
      </div>

      {/* View More Button */}
      <Link href="/">
        <button className="absolute bg-[#b16019] h-[46px] left-[53px] rounded-[30px] top-[755px] w-[272px] z-10 cursor-pointer hover:bg-[#9a5316] transition-colors">
          <span className="[font-family:'Hanken_Grotesk',Helvetica] font-extralight text-[20px] text-white">
            View More Trees and Plants
          </span>
        </button>
      </Link>
    </div>
  );
};
