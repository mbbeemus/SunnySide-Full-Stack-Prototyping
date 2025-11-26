import { Link, useParams } from "wouter";
import { getPlantBySlug, plants } from "../../../shared/plantData";

export const PlantDetail = (): JSX.Element => {
  const params = useParams();
  const slug = params.slug as string;
  const plant = getPlantBySlug(slug);

  const currentIndex = plants.findIndex((p) => p.slug === slug);
  const prevPlant = currentIndex > 0 ? plants[currentIndex - 1] : null;
  const nextPlant = currentIndex < plants.length - 1 ? plants[currentIndex + 1] : null;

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
      {/* Full-screen background image */}
      <div className="absolute h-[852px] left-[-49px] top-0 w-[500px]">
        <img
          alt={plant.commonName}
          className="absolute inset-0 max-w-none object-center object-cover pointer-events-none size-full"
          src={plant.image}
        />
      </div>

      {/* Dark gradient overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

      {/* Back button with circle background */}
      <Link href="/">
        <button className="absolute left-[26px] size-[41px] top-[22px] cursor-pointer z-20 bg-transparent border-0 flex items-center justify-center">
          <img
            alt="Back button background"
            className="block max-w-none size-full absolute"
            src="/figmaAssets/back-circle.png"
          />
          <svg className="w-[12px] h-[12px] relative z-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15 19 8 12 15 5"></polyline>
          </svg>
        </button>
      </Link>

      {/* White rounded bottom section */}
      <div className="absolute bg-white h-[20px] left-0 rounded-t-[25px] top-[852px] w-[393px]" />

      {/* Title */}
      <h1 className="absolute [font-family:'Hanken_Grotesk',Helvetica] font-extrabold leading-normal left-[18px] text-[40px] text-white top-[560px] w-[336px] z-10 drop-shadow-lg">
        <span>{plant.commonName.toUpperCase()}- </span>
        <span className="italic">{plant.scientificName}</span>
      </h1>

      {/* Learn More Button */}
      <Link href={`/plant/${plant.slug}/details`}>
        <button className="absolute bg-[#b16019] h-[46px] left-[108px] rounded-[30px] top-[745px] w-[177px] cursor-pointer hover:bg-[#9a5316] transition-colors z-10">
          <span className="[font-family:'Hanken_Grotesk',Helvetica] font-extralight text-[24px] text-white">
            Learn More
          </span>
        </button>
      </Link>

      {/* Carousel indicators */}
      <div className="absolute flex gap-[8px] left-1/2 transform -translate-x-1/2 top-[819px] z-10">
        {plants.map((p, index) => (
          <Link key={p.id} href={`/plant/${p.slug}`}>
            <div className="size-[13px] cursor-pointer">
              <div
                className={`size-full rounded-full ${
                  p.slug === slug ? "bg-[#cec36a]" : "bg-white/50"
                }`}
              />
            </div>
          </Link>
        ))}
      </div>

      {/* Right arrow navigation */}
      {nextPlant && (
        <Link href={`/plant/${nextPlant.slug}`}>
          <button className="absolute left-[326px] top-[352px] size-[74px] cursor-pointer flex items-center justify-center z-10 bg-transparent border-0 rounded-full hover:bg-white/20 transition-colors">
            <svg className="w-10 h-10 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>
        </Link>
      )}

      {/* Left arrow navigation */}
      {prevPlant && (
        <Link href={`/plant/${prevPlant.slug}`}>
          <button className="absolute left-[2px] top-[352px] size-[74px] cursor-pointer flex items-center justify-center z-10 bg-transparent border-0 rounded-full hover:bg-white/20 transition-colors">
            <svg className="w-10 h-10 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>
        </Link>
      )}
    </div>
  );
};
