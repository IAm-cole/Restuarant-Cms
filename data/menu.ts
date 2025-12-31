export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  category: "starters" | "mains" | "drinks";
}

export const menuData: MenuItem[] = [
  {
    id: 1,
    name: "Bruschetta al Pomodoro",
    description: "Grilled bread topped with fresh tomatoes, basil, garlic, and olive oil",
    price: "$12",
    image: "https://images.pexels.com/photos/1438672/pexels-photo-1438672.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "starters",
  },
  {
    id: 2,
    name: "Caprese Salad",
    description: "Fresh mozzarella, ripe tomatoes, and basil with balsamic reduction",
    price: "$14",
    image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "starters",
  },
  {
    id: 3,
    name: "Arancini",
    description: "Crispy fried risotto balls filled with mozzarella and peas",
    price: "$13",
    image: "https://images.pexels.com/photos/7937475/pexels-photo-7937475.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "starters",
  },
  {
    id: 4,
    name: "Spaghetti Carbonara",
    description: "Classic Roman pasta with eggs, pecorino cheese, and guanciale",
    price: "$22",
    image: "https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "mains",
  },
  {
    id: 5,
    name: "Osso Buco",
    description: "Braised veal shanks in white wine with vegetables and gremolata",
    price: "$38",
    image: "https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "mains",
  },
  {
    id: 6,
    name: "Risotto ai Funghi",
    description: "Creamy arborio rice with wild mushrooms and parmesan",
    price: "$26",
    image: "https://images.pexels.com/photos/1666073/pexels-photo-1666073.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "mains",
  },
  {
    id: 7,
    name: "Margherita Pizza",
    description: "Traditional pizza with San Marzano tomatoes, mozzarella, and basil",
    price: "$18",
    image: "https://images.pexels.com/photos/2147491/pexels-photo-2147491.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "mains",
  },
  {
    id: 8,
    name: "Saltimbocca alla Romana",
    description: "Veal cutlets with prosciutto and sage in white wine sauce",
    price: "$32",
    image: "https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "mains",
  },
  {
    id: 9,
    name: "Lasagna Bolognese",
    description: "Layers of pasta with rich meat sauce, béchamel, and parmesan",
    price: "$24",
    image: "https://images.pexels.com/photos/4079520/pexels-photo-4079520.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "mains",
  },
  {
    id: 10,
    name: "Italian Red Wine",
    description: "Selection of Chianti, Barolo, and Montepulciano",
    price: "$12-45",
    image: "https://images.pexels.com/photos/1407846/pexels-photo-1407846.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "drinks",
  },
  {
    id: 11,
    name: "Espresso & Cappuccino",
    description: "Authentic Italian coffee made with premium beans",
    price: "$4-6",
    image: "https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "drinks",
  },
  {
    id: 12,
    name: "Fresh Lemonade",
    description: "House-made lemonade with fresh mint and seasonal berries",
    price: "$5",
    image: "https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "drinks",
  },
];

export const menuCategories = [
  { id: "starters", name: "Starters", description: "Begin your culinary journey" },
  { id: "mains", name: "Main Dishes", description: "Our signature creations" },
  { id: "drinks", name: "Drinks", description: "Refresh and indulge" },
];
