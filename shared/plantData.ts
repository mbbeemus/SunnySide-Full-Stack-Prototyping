export interface Plant {
  id: number;
  slug: string;
  image: string;
  commonName: string;
  scientificName: string;
  badge: string;
  description: string;
  isLink?: boolean;
  linkUrl?: string;
}

export const plants: Plant[] = [
  {
    id: 1,
    slug: "atlas-cedar",
    image: "/figmaAssets/rectangle-62.png",
    commonName: "Atlas Cedar",
    scientificName: "Cedrus atlantica",
    badge: "Non-Native Ornamental",
    description:
      "The Atlas cedar (Cedrus atlantica) is a striking ornamental tree native to the Atlas Mountains of Morocco. Recognized for its 1–2-inch needles and sizeable 6–10-inch cones, it is often planted in landscapes for its graceful form and evergreen foliage. Though not native to the United States, it has become a popular choice for parks, estates, and other cultivated spaces due to its durability and visual appeal.\n\nBeyond its aesthetic value, the Atlas cedar has practical uses as well. Its wood is valued for timber, contributing to its long-standing significance in regions where it grows naturally. One famous example of its cultural presence is the Atlas cedar planted on the White House lawn, which once served as the support tree for Amy Carter's treehouse—highlighting both its strength and its place in American landscape history.",
  },
  {
    id: 2,
    slug: "beech",
    image: "/figmaAssets/rectangle-63.png",
    commonName: "Beech",
    scientificName: "Fagus grandiflora",
    badge: "Native",
    description:
      "The American beech is a native tree recognized for its smooth gray bark, oval 2–6-inch leaves with fine incurving teeth, and distinctive prickly four-part burs that contain shiny triangular seeds. Its stately presence and dense canopy make it a common feature in eastern forests.\n\nBeech wood is highly versatile and historically used for furniture, flooring, veneer, tools, wedges, and charcoal. Its bark, unfortunately, is often carved with initials and messages due to its smoothness. Beyond its beauty, the tree has also contributed to medicinal creosote derivatives used historically for various treatments.",
  },
  {
    id: 3,
    slug: "blackjack-oak",
    image: "/figmaAssets/rectangle-64.png",
    commonName: "Blackjack Oak",
    scientificName: "Quercus marilandica Muench",
    badge: "Native",
    description:
      "Blackjack oak (Quercus marilandica) is a native deciduous tree common in eastern North America. It is named for its dark, nearly black bark and is known for its ability to thrive in poor, dry soils. The tree produces acorns that are an important food source for wildlife.",
  },
  {
    id: 4,
    slug: "black-locust",
    image: "/figmaAssets/rectangle-65.png",
    commonName: "Black Locust",
    scientificName: "Robinia pseudoacacia",
    badge: "Native",
    description:
      "Black locust (Robinia pseudoacacia) is a native deciduous tree known for its hard, durable wood and fragrant white flowers that bloom in spring. It has become naturalized throughout much of North America and is valued for its rapid growth and ability to fix nitrogen in the soil.",
  },
  {
    id: 5,
    slug: "black-oak",
    image: "/figmaAssets/rectangle-66.png",
    commonName: "Black Oak",
    scientificName: "Quercus velutina L.",
    badge: "Native",
    description:
      "Black oak (Quercus velutina) is a native deciduous tree found throughout eastern North America. It is named for its dark, nearly black bark and is valued for its hard wood. The tree produces acorns that provide food for wildlife, and its fall foliage ranges from yellow to red.",
  },
  {
    id: 6,
    slug: "bloodroot",
    image: "/figmaAssets/rectangle-67.png",
    commonName: "Bloodroot",
    scientificName: "Sanguinaria canadensis",
    badge: "Non-Native Ornamental",
    description:
      "Bloodroot (Sanguinaria canadensis) is a native spring-flowering plant with distinctive white flowers. Named for the reddish sap found in its underground rhizomes, bloodroot has been used traditionally in herbal medicine. It typically blooms in early spring before the forest canopy fully leafs out.",
    isLink: true,
    linkUrl:
      "https://www.google.com/search?sca_esv=4b0dd27820f27a02&sxsrf=AE3TifOx9CaX13e_0F4sSrtkx2kNdmrKtw%3A1764172950880&q=Sanguinaria+canadensis&source=lnms&fbs=AIIjpHz30rPMyW-0vSP0k1VTNmO_w7HWzdssfT8--zJ8qNsl8L7-5q__n7BwgNeB-qyHnROdUjUk3HDUts89rJ1yvY2t1jEEvlUK0L1kms5XMmpgLOgYIOSvM8ByFl-Eru68q_i4LXZVCa5d0AQs3aN6pIONBgu8iTKCBMpL4VMxGT_G-OC67hSNOUxapbuCZvO7dZWWhQoRlZo2m2huWkkp4ACYuMRSsnX0_84BMuNmUNmIFG9H9qM&sa=X&ved=2ahUKEwjdsIf-nJCRAxXLMlkFHTIGFJ4QgK4QegQIAxAD&biw=1440&bih=680&dpr=2&mstk=AUtExfBhEHSm5sEa_juveJm6HHvi60g6JBa-qzDBJJSkwnvV6o2vICWlHyr-sgM0YPU8Aia145y2tdUgC5MUY-NkZ_-POk19HUkOANEvQGcHbz2slNLxhtwkuYqG3jfQw3_BWJDorGiAQdiqd0QDkwMV1wfipqodpqNGXI8Our-K79PPWKQ&csui=3",
  },
];

export function getPlantBySlug(slug: string): Plant | undefined {
  return plants.find((plant) => plant.slug === slug);
}
