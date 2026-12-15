import { images } from "./images";

export const cafe = {
  name: "KAMPOT BREW",
  tagline: "A Taste of Cambodia.",
  intro:
    "A café built around one idea: coffee worth slowing down for. [CAFÉ DESCRIPTION — TO BE PROVIDED BY BUSINESS]",
  address: "[ADDRESS]",
  openingHours: "[OPENING HOURS]",
  directions: "[DIRECTIONS / LANDMARKS — TO BE PROVIDED]",
  highlights: [
    {
      title: "A Seat Worth Staying For",
      description: "[DETAIL TO BE PROVIDED — e.g. seating, atmosphere, design]",
    },
    {
      title: "Coffee, Made Carefully",
      description: "[DETAIL TO BE PROVIDED — e.g. brewing methods offered in-café]",
    },
    {
      title: "From Cup to Bag",
      description: "Everything brewed in the café is also sold by the bag to take home.",
    },
  ],
  gallery: [images.cafeLoungePlants, images.cafeRattanCorner, images.homeCafeIntro, images.cafeWindowSeating],
  menu: [
    {
      category: "Espresso",
      items: [
        { name: "Espresso", description: "[DESCRIPTION TO BE PROVIDED]", price: "[PRICE TO BE PROVIDED]" },
        { name: "Americano", description: "[DESCRIPTION TO BE PROVIDED]", price: "[PRICE TO BE PROVIDED]" },
        { name: "Cappuccino", description: "[DESCRIPTION TO BE PROVIDED]", price: "[PRICE TO BE PROVIDED]" },
      ],
    },
    {
      category: "Filter Coffee",
      items: [
        { name: "Pour Over", description: "[DESCRIPTION TO BE PROVIDED]", price: "[PRICE TO BE PROVIDED]" },
        { name: "Cold Brew", description: "[DESCRIPTION TO BE PROVIDED]", price: "[PRICE TO BE PROVIDED]" },
      ],
    },
    {
      category: "Non-Coffee",
      items: [
        { name: "Khmer Iced Tea", description: "[DESCRIPTION TO BE PROVIDED]", price: "[PRICE TO BE PROVIDED]" },
        { name: "Hot Chocolate", description: "[DESCRIPTION TO BE PROVIDED]", price: "[PRICE TO BE PROVIDED]" },
      ],
    },
  ],
};
