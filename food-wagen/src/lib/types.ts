export type Restaurant = {
  name: string;
  logo: string;
  status: "Open Now" | "Closed";
};

export type Food = {
  id: string;
  name: string;
  image: string;
  rating: number;
  price?: string;
  restaurant?: Restaurant;
};
