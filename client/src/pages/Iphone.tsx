import React from "react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

interface PlantItem {
  id: number;
  image: string;
  commonName: string;
  scientificName: string;
  isLink?: boolean;
  linkUrl?: string;
  badge: string;
}

const plantData: PlantItem[] = [
  {
    id: 1,
    image: "/figmaAssets/rectangle-62.png",
    commonName: "Atlas Cedar",
    scientificName: "Cedrus atlantica",
    badge: "Non-Native Ornamental",
  },
  {
    id: 2,
    image: "/figmaAssets/rectangle-63.png",
    commonName: "Beech",
    scientificName: "Fagus grandiflora",
    badge: "Native",
  },
  {
    id: 3,
    image: "/figmaAssets/rectangle-64.png",
    commonName: "Blackjack Oak",
    scientificName: "Quercus marilandica Muench",
    badge: "Native",
  },
  {
    id: 4,
    image: "/figmaAssets/rectangle-65.png",
    commonName: "Black Locust",
    scientificName: "Robinia pseudoacacia",
    badge: "Native",
  },
  {
    id: 5,
    image: "/figmaAssets/rectangle-66.png",
    commonName: "Black Oak",
    scientificName: "Quercus velutina L.",
    badge: "Native",
  },
  {
    id: 6,
    image: "/figmaAssets/rectangle-67.png",
    commonName: "Bloodroot",
    scientificName: "Sanguinaria canadensis",
    isLink: true,
    linkUrl:
      "https://www.google.com/search?sca_esv=4b0dd27820f27a02&sxsrf=AE3TifOx9CaX13e_0F4sSrtkx2kNdmrKtw%3A1764172950880&q=Sanguinaria+canadensis&source=lnms&fbs=AIIjpHz30rPMyW-0vSP0k1VTNmO_w7HWzdssfT8--zJ8qNsl8L7-5q__n7BwgNeB-qyHnROdUjUk3HDUts89rJ1yvY2t1jEEvlUK0L1kms5XMmpgLOgYIOSvM8ByFl-Eru68q_i4LXZVCa5d0AQs3aN6pIONBgu8iTKCBMpL4VMxGT_G-OC67hSNOUxapbuCZvO7dZWWhQoRlZo2m2huWkkp4ACYuMRSsnX0_84BMuNmUNmIFG9H9qM&sa=X&ved=2ahUKEwjdsIf-nJCRAxXLMlkFHTIGFJ4QgK4QegQIAxAD&biw=1440&bih=680&dpr=2&mstk=AUtExfBhEHSm5sEa_juveJm6HHvi60g6JBa-qzDBJJSkwnvV6o2vICWlHyr-sgM0YPU8Aia145y2tdUgC5MUY-NkZ_-POk19HUkOANEvQGcHbz2slNLxhtwkuYqG3jfQw3_BWJDorGiAQdiqd0QDkwMV1wfipqodpqNGXI8Our-K79PPWKQ&csui=3",
    badge: "Non-Native Ornamental",
  },
];

export const Iphone = (): JSX.Element => {
  return (
    <div className="bg-white overflow-hidden w-full min-w-[393px] min-h-[1059px] flex flex-col">
      <header className="pt-[71px] px-[13px] pb-8">
        <h1 className="w-full [font-family:'Afacad',Helvetica] font-bold text-[#7a3628] text-[64px] text-center tracking-[0] leading-[50px]">
          Sunnyside Nature Tour
        </h1>
        <p className="mt-[137px] mx-auto w-[330px] [font-family:'Hanken_Grotesk',Helvetica] font-extralight text-black text-2xl text-center tracking-[0] leading-[normal]">
          Explore the beautiful nature on Sunnyside&apos;s Campus.
        </p>
      </header>

      <main className="flex flex-col px-[27px] mt-[126px]">
        {plantData.map((plant, index) => (
          <React.Fragment key={plant.id}>
            <article className="flex gap-[23px] items-start py-0">
              <img
                className="w-[86px] h-[86px] rounded-[15px] object-cover flex-shrink-0"
                alt={plant.commonName}
                src={plant.image}
              />

              <div className="flex flex-col gap-[7px] flex-1 pt-0">
                <h2 className="[font-family:'Hanken_Grotesk',Helvetica] font-normal text-black text-2xl tracking-[0] leading-[normal]">
                  {plant.commonName}
                </h2>

                {plant.isLink ? (
                  <a
                    className="[font-family:'Hanken_Grotesk',Helvetica] font-thin italic text-black text-base tracking-[0] leading-[normal]"
                    href={plant.linkUrl}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {plant.scientificName}
                  </a>
                ) : (
                  <p className="[font-family:'Hanken_Grotesk',Helvetica] font-thin italic text-black text-base tracking-[0] leading-[normal]">
                    {plant.scientificName}
                  </p>
                )}

                <Badge className="w-fit h-[23px] bg-[#cec36a] hover:bg-[#cec36a] rounded-[5px] px-[15px] border-0">
                  <span className="[font-family:'Hanken_Grotesk',Helvetica] font-light text-white text-[13px] tracking-[0] leading-[normal]">
                    {plant.badge}
                  </span>
                </Badge>
              </div>
            </article>

            {index < plantData.length - 1 && (
              <Separator className="my-[17px] bg-black/20" />
            )}
          </React.Fragment>
        ))}
      </main>
    </div>
  );
};
