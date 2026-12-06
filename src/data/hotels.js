export const hotels = [
  {
    id: "rio",
    cityKey: "rio",
    countryKey: "brazil",
    name: "Alvora Palace",
    descriptionKey: "rioDescription",
    atmosphereKey: "rioAtmosphere",
    priceUsd: 580,
    suites: [
      { id: "ocean", nameKey: "suiteOcean", priceFactor: 1 },
      { id: "garden", nameKey: "suiteGarden", priceFactor: 1.3 },
      { id: "signature", nameKey: "suiteSignature", priceFactor: 1.8 },
    ],
    image:
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Palace hotel surrounded by palm trees beside the sea",
  },
  {
    id: "cancun",
    cityKey: "cancun",
    countryKey: "mexico",
    name: "Casa Mar Azul",
    descriptionKey: "cancunDescription",
    atmosphereKey: "cancunAtmosphere",
    priceUsd: 420,
    suites: [
      { id: "ocean", nameKey: "suiteOcean", priceFactor: 1 },
      { id: "garden", nameKey: "suiteGarden", priceFactor: 1.3 },
      { id: "signature", nameKey: "suiteSignature", priceFactor: 1.8 },
    ],
    image:
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "A secluded resort pool overlooking tropical gardens",
  },
  {
    id: "paris",
    cityKey: "paris",
    countryKey: "france",
    name: "Maison Lumière",
    descriptionKey: "parisDescription",
    atmosphereKey: "parisAtmosphere",
    priceUsd: 690,
    suites: [
      { id: "ocean", nameKey: "suiteClassic", priceFactor: 1 },
      { id: "garden", nameKey: "suiteGarden", priceFactor: 1.3 },
      { id: "signature", nameKey: "suiteSignature", priceFactor: 1.8 },
    ],
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Classic Parisian architecture at golden hour",
  },
];
