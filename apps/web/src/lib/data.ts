import type { Category, Dish, Restaurant } from "@freshbite/shared";

const img = (name: string) => `/images/${name}.jpg`;

// Sample data for Phase 1. Phase 2 replaces this with the catalogue API.
export const categories: Category[] = [
  { slug: "pizza", name: "Pizza", image: img("pizza-margherita") },
  { slug: "burgers", name: "Burgers", image: img("burger-classic") },
  { slug: "indian", name: "Indian", image: img("paneer") },
  { slug: "asian", name: "Asian", image: img("ramen") },
  { slug: "healthy", name: "Healthy", image: img("salad-green") },
  { slug: "desserts", name: "Desserts", image: img("dessert-cake") },
];

export const restaurants: Restaurant[] = [
  { slug: "ember-and-crust", name: "Ember & Crust", cuisines: ["Pizza", "Italian"], image: img("rest-warm"), rating: 4.7, deliveryMinutes: 30, deliveryFee: 4000 },
  { slug: "stack-house", name: "Stack House", cuisines: ["Burgers", "American"], image: img("rest-bar"), rating: 4.5, deliveryMinutes: 25, deliveryFee: 3000 },
  { slug: "saffron-table", name: "Saffron Table", cuisines: ["North Indian", "South Indian"], image: img("rest-table"), rating: 4.8, deliveryMinutes: 35, deliveryFee: 3500 },
  { slug: "green-fork", name: "The Green Fork", cuisines: ["Healthy", "Asian", "Desserts"], image: img("rest-cafe"), rating: 4.6, deliveryMinutes: 28, deliveryFee: 2500 },
];

function dish(
  slug: string, name: string, restaurant: string, category: string,
  rupees: number, photo: string, isVeg: boolean, rating: number, description: string,
): Dish {
  return { slug, name, restaurant, category, price: rupees * 100, image: img(photo), isVeg, rating, description };
}

export const dishes: Dish[] = [
  dish("margherita", "Wood-fired Margherita", "ember-and-crust", "pizza", 329, "pizza-margherita", true, 4.8, "San Marzano tomato, mozzarella and fresh basil."),
  dish("paneer-tikka-pizza", "Paneer Tikka Pizza", "ember-and-crust", "pizza", 379, "pizza-paneer", true, 4.9, "Charred paneer, capsicum and onion on a blistered crust."),
  dish("pepperoni", "Loaded Pepperoni", "ember-and-crust", "pizza", 429, "pizza-pepperoni", false, 4.6, "Thin crust covered edge to edge."),
  dish("penne", "Penne Bolognese", "ember-and-crust", "pizza", 349, "pasta", false, 4.4, "Slow-cooked meat sauce and aged cheese."),
  dish("classic-burger", "The Classic Stack", "stack-house", "burgers", 249, "burger-classic", false, 4.7, "Double patty, cheddar, pickles and house sauce."),
  dish("smoky-burger", "Smoky Cheese Burger", "stack-house", "burgers", 279, "burger-double", false, 4.5, "Char-grilled patty with melted cheese."),
  dish("paneer-butter", "Paneer Butter Masala", "saffron-table", "indian", 299, "paneer", true, 4.9, "Soft paneer in a tomato and cashew gravy."),
  dish("veg-biryani", "Hyderabadi Veg Biryani", "saffron-table", "indian", 269, "biryani", true, 4.6, "Long-grain rice layered with spiced vegetables."),
  dish("masala-dosa", "Masala Dosa Platter", "saffron-table", "indian", 179, "dosa", true, 4.8, "Crisp dosa with sambar and four chutneys."),
  dish("prawn-ramen", "Prawn Shoyu Ramen", "green-fork", "asian", 389, "ramen", false, 4.7, "Soy broth, soft egg and garlic prawns."),
  dish("hakka-noodles", "Veg Hakka Noodles", "green-fork", "asian", 219, "noodles", true, 4.3, "Wok-tossed with crunchy vegetables."),
  dish("protein-bowl", "Tofu Power Bowl", "green-fork", "healthy", 319, "hero-bowl", false, 4.6, "Glazed tofu, egg, edamame and greens."),
  dish("garden-salad", "Avocado Garden Salad", "green-fork", "healthy", 289, "salad-green", true, 4.5, "Avocado, chickpeas and roast sweet potato."),
  dish("choco-cake", "Chocolate Drip Cake", "green-fork", "desserts", 449, "dessert-cake", true, 4.9, "Dark chocolate sponge with ganache."),
  dish("pancakes", "Honey Banana Pancakes", "green-fork", "desserts", 229, "pancakes", true, 4.4, "A tall stack with banana and honey."),
];
