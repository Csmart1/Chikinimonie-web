export interface MenuItem {
  id: number;
  name: string;
  price: number;
  tag: string;
  desc: string;
  category: string;      
  subCategory?: string; 
  image: string;
  featured: boolean;    
  frequent: boolean;    
}

export const menuData: MenuItem[] = [

  // --- RICE DISHES (3) ---
  {
    id: 1,
    name: "Signature Jollof",
    price: 12.0,
    tag: "Best Seller",
    desc: "Long-grain rice cooked in a rich tomato and bell pepper base.",
    category: "Restaurant",
    subCategory: "Rice Dishes",
    image: "/images/jellof.png",
    featured: true,
    frequent: true,
  },
  {
    id: 2,
    name: "Special Fried Rice",
    price: 13.0,
    tag: "Popular",
    desc: "Stir-fried with colorful vegetables and signature spices.",
    category: "Restaurant",
    subCategory: "Rice Dishes",
    image: "/images/fried-rice.png",
    featured: true,
    frequent: false,
  },
  {
    id: 3,
    name: "Ofada Rice",
    price: 14.5,
    tag: "Authentic",
    desc: "Palm oil based rice cooked with locust beans and dried fish.",
    category: "Restaurant",
    subCategory: "Rice Dishes",
    image: "/images/ofada.png",
    featured: true,
    frequent: true,
  },

  // --- SOUPS (9) ---

  {
    id: 4,
    name: "Egusi Soup",
    price: 15.0,
    tag: "Traditional",
    desc: "Melon seeds cooked with spinach and assorted proteins.",
    category: "Restaurant",
    subCategory: "Soups",
    image: "/images/egusi-soup.png",
    featured: true,
    frequent: true,
  },
  {
    id: 5,
    name: "Okra Deluxe",
    price: 12.0,
    tag: "Fresh",
    desc: "Crunchy okra cooked with fresh seafood and spices.",
    category: "Restaurant",
    subCategory: "Soups",
    image: "/images/okro-soup.png",
    featured: true,
    frequent: false,
  },
  {
    id: 6,
    name: "Afang Special",
    price: 16.0,
    tag: "Nutritious",
    desc: "Rich leafy soup made with Afang and waterleaves.",
    category: "Restaurant",
    subCategory: "Soups",
    image: "/images/afang-soup.png",
    featured: false,
    frequent: false,
  },
  { id: 7, name: "Bitterleaf Soup", price: 15.5, tag: "Delta Style", desc: "Palm nut fruit extract soup served with fresh catfish.", category: "Restaurant", subCategory: "Soups", image: "/images/Bitterleaf-Soup.png", featured: false, frequent: false },
  { id: 8, name: "Ogbono Soup", price: 13.0, tag: "Classic", desc: "Silky wild mango seed soup with assorted meats.", category: "Restaurant", subCategory: "Soups", image: "/images/ogbono-soup.png", featured: false, frequent: false },
  { id: 9, name: "Ewedu Soup", price: 18.0, tag: "Premium", desc: "Seafood medley in a light, spicy broth.", category: "Restaurant", subCategory: "Soups", image: "/images/ewedu.png", featured: false, frequent: false },
  { id: 10, name: "Edikang Ikong", price: 17.0, tag: "Royal", desc: "The ultimate vegetable soup with pumpkin and waterleaves.", category: "Restaurant", subCategory: "Soups", image: "/images/edikang-ikong-soup.png", featured: false, frequent: false },
  { id: 11, name: "Nsala Soup", price: 14.0, tag: "Authentic", desc: "Traditionally washed bitterleaf with cocoayam base.", category: "Restaurant", subCategory: "Soups", image: "/images/nsala-soup.png", featured: false, frequent: false },
  { id: 12, name: "Efo Soup", price: 14.5, tag: "Fresh", desc: "Delicate Oha leaves cooked with achi thickener.", category: "Restaurant", subCategory: "Soups", image: "/images/efo-soup.png", featured: true, frequent: false },

  // --- SWALLOW (4) ---

  { id: 13, name: "Pounded Yam", price: 5.0, tag: "Classic", desc: "Smooth and stretchy freshly pounded yam.", category: "Restaurant", subCategory: "Swallow", image: "/images/pounded-yam-swallow.png", featured: false, frequent: false },
  { id: 14, name: "Eba (Yellow/White)", price: 3.0, tag: "Daily", desc: "Processed cassava flakes, served hot.", category: "Restaurant", subCategory: "Swallow", image: "/images/eba-swallow.png", featured: false, frequent: false },
  { id: 15, name: "Wheat Meal", price: 4.5, tag: "Healthy", desc: "Fiber-rich swallow for the health-conscious.", category: "Restaurant", subCategory: "Swallow", image: "/images/wheat-swallow.png", featured: false, frequent: false },
  { id: 16, name: "Semovita", price: 4.0, tag: "Smooth", desc: "Fine semolina flour cooked to a smooth texture.", category: "Restaurant", subCategory: "Swallow", image: "/images/semo-swallow.png", featured: false, frequent: false },

  // --- INTERCONTINENTAL (5) ---

  { id: 17, name: "Garnished Snail", price: 18.0, tag: "Creamy", desc: "Fettuccine in rich parmesan cream sauce.", category: "Restaurant", subCategory: "Intercontinental", image: "/images/snail.png", featured: false, frequent: false },
  { id: 18, name: "Garnished Spaghetti", price: 20.0, tag: "Chef Choice", desc: "Layered pasta with bolognese and bechamel.", category: "Restaurant", subCategory: "Intercontinental", image: "/images/spaghetti.png", featured: false, frequent: false },
  { id: 19, name: "Isiewu", price: 25.0, tag: "Luxury", desc: "Pan-seared salmon with lemon butter sauce.", category: "Restaurant", subCategory: "Intercontinental", image: "/images/isiewu.webp", featured: true, frequent: false },
  { id: 20, name: "Fried Yam and Egg Sauce", price: 16.5, tag: "Oriental", desc: "Asian-style noodles with crisp vegetables.", category: "Restaurant", subCategory: "Intercontinental", image: "/images/yam.png", featured: true, frequent: false },
  { id: 21, name: "Chicken and Chips", price: 35.0, tag: "Signature", desc: "Prime cut steak with mashed potatoes.", category: "Restaurant", subCategory: "Intercontinental", image: "/images/Chicken-Chips.png", featured: true, frequent: false },

  // --- PROTEINS (5) ---

  { id: 22, name: "Grilled Turkey", price: 8.5, tag: "Lean", desc: "Juicy, well-seasoned grilled turkey.", category: "Proteins", image: "/images/turkey.png", featured: false, frequent: true },
  { id: 23, name: "Grilled Beef", price: 7.0, tag: "Crispy", desc: "Golden fried seasoned catfish steak.", category: "Proteins", image: "/images/beef.png", featured: false, frequent: false },
  { id: 24, name: "Fried Chicken", price: 6.5, tag: "Hot", desc: "Peppered gizzard with onions and peppers.", category: "Proteins", image: "/images/chicken.png", featured: true, frequent: false },
  { id: 25, name: "Garnished Goat Meat", price: 9.0, tag: "Spicy", desc: "Traditional spiced thin-cut grilled beef.", category: "Proteins", image: "/images/goat.png", featured: true, frequent: false },
  { id: 26, name: "Assorted Snail", price: 10.0, tag: "Platter", desc: "A mix of shaki, liver, and beef.", category: "Proteins", image: "/images/snail.png", featured: true, frequent: false },

  // --- COFFEE (5) ---

  { id: 27, name: "Gold Dust Latte", price: 6.0, tag: "Premium", desc: "Espresso with velvety milk and edible gold.", category: "Coffee", image: "/images/latte.png", featured: false, frequent: false },
  { id: 28, name: "Caramel Macchiato", price: 6.5, tag: "Sweet", desc: "Espresso with steamed milk and caramel.", category: "Coffee", image: "/images/macchiatto.png", featured: true, frequent: false },
  { id: 29, name: "Mocha", price: 4.5, tag: "Strong", desc: "Pure, intense roasted coffee beans.", category: "Coffee", image: "/images/mocha.png", featured: true, frequent: false },
  { id: 30, name: "Cappuccino", price: 5.5, tag: "Classic", desc: "Perfectly balanced foam and espresso.", category: "Coffee", image: "/images/capuccino.png", featured: true, frequent: false },
  { id: 31, name: "Americano", price: 7.0, tag: "Cold", desc: "Refreshing iced espresso with vanilla.", category: "Coffee", image: "/images/americano.webp", featured: false, frequent: false },

  // --- COMBOS (5) ---

  { id: 32, name: "Sunday Platter", price: 45.0, tag: "Family", desc: "Jollof, Fried Rice, 2 Proteins, and 1L Drink.", category: "Combos", image: "/images/sunday-combo.png", featured: false, frequent: false },
  { id: 33, name: "Work Lunch Box", price: 15.0, tag: "Value", desc: "Rice, Protein, and a side of plantain.", category: "Combos", image: "/images/lunch-combo.png", featured: false, frequent: false },
  { id: 34, name: "Party Pack", price: 80.0, tag: "Big", desc: "Large tray of Jollof with 10 Chicken pieces.", category: "Combos", image: "/images/party-combo.png", featured: false, frequent: false },
  { id: 35, name: "Breakfast Tray", price: 12.0, tag: "Morning", desc: "Coffee, Pastry, and Fruit Cup.", category: "Combos", image: "/images/breakfast-combo.png", featured: false, frequent: false },
  { id: 36, name: "Couple's Night", price: 35.0, tag: "Date", desc: "2 Mains, 2 Drinks, and a shared dessert.", category: "Combos", image: "/images/couples-combo.png", featured: false, frequent: false },
];