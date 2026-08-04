import buy from "../assets/image/buy-home.jpg";
import rent from "../assets/image/rent-home.jpg";
import apartment from "../assets/image/apartment.jpg";
import villa from "../assets/image/villa.jpg";
import plot from "../assets/image/plot.jpg";
import commercial from "../assets/image/hero1-bg.jpg";

const propertyData = [
  {
    id: 1,
    title: "Buy a Home",
    image: buy,
    price: "$250k",
    badge: "Popular",
  },
  {
    id: 2,
    title: "Rent a Home",
    image: rent,
    price: "$1.2k/mo",
    badge: "New",
  },
  {
    id: 3,
    title: "Apartments",
    image: apartment,
    price: "$180k",
  },
  {
    id: 4,
    title: "Luxury Villas",
    image: villa,
    price: "$850k",
    badge: "Premium",
  },
  {
    id: 5,
    title: "Plots & Land",
    image: plot,
    price: "$95k",
  },
  {
    id: 6,
    title: "Commercial",
    image: commercial,
    price: "$400k",
  },
];

export default propertyData;