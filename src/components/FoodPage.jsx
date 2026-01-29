import React, { useState, useEffect } from 'react';
import { Star, Clock, MapPin, ChevronRight, Search, Plus, Minus } from 'lucide-react';

const CUISINES = [
  { id: 'all', name: 'All Cuisines', count: 124 },
  { id: 'biryani', name: 'Biryani', count: 45 },
  { id: 'pizza', name: 'Pizza', count: 32 },
  { id: 'burger', name: 'Burger', count: 28 },
  { id: 'chinese', name: 'Chinese', count: 36 },
  { id: 'north-indian', name: 'North Indian', count: 52 },
  { id: 'south-indian', name: 'South Indian', count: 24 },
  { id: 'healthy', name: 'Healthy', count: 18 },
  { id: 'dessert', name: 'Desserts', count: 40 },
];

// Expanded Mock Data - Food Items (Dishes) instead of Restaurants
const FOOD_ITEMS = [
  // Biryani (8 items)
  { id: 1, name: 'Hyderabadi Chicken Biryani', cuisine: 'biryani', rating: 4.5, time: '30-40 min', price: '₹350', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=500&auto=format&fit=crop', description: 'Authentic Hyderabadi style chicken biryani with salan.' },
  { id: 101, name: 'Mutton Dum Biryani', cuisine: 'biryani', rating: 4.4, time: '40-50 min', price: '₹450', image: 'https://images.unsplash.com/photo-1630855863342-16311d301c56?q=80&w=500&auto=format&fit=crop', description: 'Slow-cooked mutton biryani with aromatic spices.' },
  { id: 102, name: 'Paneer Biryani', cuisine: 'biryani', rating: 4.2, time: '35-45 min', price: '₹280', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=500&auto=format&fit=crop', description: 'Delicious paneer biryani for vegetarians.' },
  { id: 103, name: 'Egg Biryani', cuisine: 'biryani', rating: 4.1, time: '30-40 min', price: '₹250', image: 'https://images.unsplash.com/photo-1626804475297-411d8c6b7189?q=80&w=500&auto=format&fit=crop', description: 'Spicy egg biryani served with raita.' },
  { id: 104, name: 'Kolkata Chicken Biryani', cuisine: 'biryani', rating: 4.0, time: '25-35 min', price: '₹320', image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?q=80&w=500&auto=format&fit=crop', description: 'Biryani with potato and egg, Kolkata style.' },
  { id: 105, name: 'Veg Dum Biryani', cuisine: 'biryani', rating: 4.3, time: '30-40 min', price: '₹240', image: 'https://images.unsplash.com/photo-1642821373181-696a54913e93?q=80&w=500&auto=format&fit=crop', description: 'Mixed vegetables cooked with basmati rice.' },
  { id: 106, name: 'Prawns Biryani', cuisine: 'biryani', rating: 4.6, time: '40-50 min', price: '₹480', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=500&auto=format&fit=crop', description: 'Flavorful prawns biryani with coastal spices.' },
  { id: 107, name: 'Keema Biryani', cuisine: 'biryani', rating: 4.5, time: '45-55 min', price: '₹400', image: 'https://images.unsplash.com/photo-1630855863342-16311d301c56?q=80&w=500&auto=format&fit=crop', description: 'Minced meat biryani rich in flavor.' },

  // Pizza (8 items)
  { id: 2, name: 'Margherita Pizza', cuisine: 'pizza', rating: 4.3, time: '25-35 min', price: '₹250', image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=500&auto=format&fit=crop', description: 'Classic cheese and tomato pizza.' },
  { id: 201, name: 'Pepperoni Pizza', cuisine: 'pizza', rating: 4.1, time: '30-40 min', price: '₹350', image: 'https://images.unsplash.com/photo-1593560708920-6316e4a6ad2b?q=80&w=500&auto=format&fit=crop', description: 'Loaded with pepperoni slices.' },
  { id: 202, name: 'Veggie Supreme', cuisine: 'pizza', rating: 4.4, time: '35-45 min', price: '₹300', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=500&auto=format&fit=crop', description: 'Onions, peppers, mushrooms, and olives.' },
  { id: 203, name: 'BBQ Chicken Pizza', cuisine: 'pizza', rating: 4.2, time: '20-30 min', price: '₹380', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=500&auto=format&fit=crop', description: 'BBQ sauce, chicken, and red onions.' },
  { id: 204, name: 'Cheese Burst Pizza', cuisine: 'pizza', rating: 4.0, time: '30-40 min', price: '₹400', image: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?q=80&w=500&auto=format&fit=crop', description: 'Extra cheese inside and out.' },
  { id: 205, name: 'Mushroom Riot', cuisine: 'pizza', rating: 4.5, time: '25-35 min', price: '₹280', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=500&auto=format&fit=crop', description: 'Overloaded with fresh mushrooms.' },
  { id: 206, name: 'Spicy Paneer Pizza', cuisine: 'pizza', rating: 3.9, time: '35-45 min', price: '₹320', image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?q=80&w=500&auto=format&fit=crop', description: 'Spicy paneer cubes with paprika.' },
  { id: 207, name: 'Chicken Golden Delight', cuisine: 'pizza', rating: 4.6, time: '40-50 min', price: '₹420', image: 'https://images.unsplash.com/photo-1571407970349-bc487eac91c4?q=80&w=500&auto=format&fit=crop', description: 'Golden corn and grilled chicken.' },

  // Burger (8 items)
  { id: 3, name: 'Classic Chicken Burger', cuisine: 'burger', rating: 4.1, time: '20-30 min', price: '₹180', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=500&auto=format&fit=crop', description: 'Juicy chicken patty with lettuce and mayo.' },
  { id: 301, name: 'Veggie Burger', cuisine: 'burger', rating: 4.3, time: '15-25 min', price: '₹120', image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=500&auto=format&fit=crop', description: 'Crispy veg patty with fresh veggies.' },
  { id: 302, name: 'Double Cheeseburger', cuisine: 'burger', rating: 4.0, time: '25-35 min', price: '₹250', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=500&auto=format&fit=crop', description: 'Two patties with double cheese.' },
  { id: 303, name: 'Spicy Chicken Burger', cuisine: 'burger', rating: 4.4, time: '30-40 min', price: '₹200', image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=500&auto=format&fit=crop', description: 'Spicy sauce with crispy chicken.' },
  { id: 304, name: 'Paneer Royal Burger', cuisine: 'burger', rating: 4.2, time: '25-35 min', price: '₹160', image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?q=80&w=500&auto=format&fit=crop', description: 'Grilled paneer slab with tandoori mayo.' },
  { id: 305, name: 'Crispy Fish Burger', cuisine: 'burger', rating: 4.1, time: '20-30 min', price: '₹220', image: 'https://images.unsplash.com/photo-1615557960916-5f4791effe9d?q=80&w=500&auto=format&fit=crop', description: 'Fillet of fish with tartar sauce.' },
  { id: 306, name: 'Aloo Tikki Burger', cuisine: 'burger', rating: 3.8, time: '30-40 min', price: '₹99', image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=500&auto=format&fit=crop', description: 'Indian style potato patty burger.' },
  { id: 307, name: 'Lamb Burger', cuisine: 'burger', rating: 4.7, time: '35-45 min', price: '₹300', image: 'https://images.unsplash.com/photo-1586190848861-99c8a3fb7ea5?q=80&w=500&auto=format&fit=crop', description: 'Juicy lamb patty with caramelized onions.' },

  // Chinese (8 items)
  { id: 4, name: 'Hakka Noodles', cuisine: 'chinese', rating: 4.4, time: '35-45 min', price: '₹180', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?q=80&w=500&auto=format&fit=crop', description: 'Stir-fried noodles with veggies.' },
  { id: 401, name: 'Chicken Fried Rice', cuisine: 'chinese', rating: 4.6, time: '40-50 min', price: '₹220', image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=500&auto=format&fit=crop', description: 'Classic fried rice with chicken chunks.' },
  { id: 402, name: 'Veg Momos (8pcs)', cuisine: 'chinese', rating: 4.2, time: '20-30 min', price: '₹120', image: 'https://images.unsplash.com/photo-1626015424673-36acd39254cc?q=80&w=500&auto=format&fit=crop', description: 'Steamed dumplings with spicy dip.' },
  { id: 403, name: 'Chilli Chicken', cuisine: 'chinese', rating: 4.5, time: '35-45 min', price: '₹250', image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=500&auto=format&fit=crop', description: 'Spicy chicken appetizer.' },
  { id: 404, name: 'Manchurian Dry', cuisine: 'chinese', rating: 4.0, time: '30-40 min', price: '₹200', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb74b?q=80&w=500&auto=format&fit=crop', description: 'Veg balls in spicy sauce.' },
  { id: 405, name: 'Spring Rolls', cuisine: 'chinese', rating: 4.3, time: '25-35 min', price: '₹150', image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=500&auto=format&fit=crop', description: 'Crispy rolls with veg filling.' },
  { id: 406, name: 'Kung Pao Chicken', cuisine: 'chinese', rating: 4.1, time: '30-40 min', price: '₹280', image: 'https://images.unsplash.com/photo-1617093727343-374698b1b08d?q=80&w=500&auto=format&fit=crop', description: 'Spicy stir-fry with peanuts.' },
  { id: 407, name: 'Schezwan Noodles', cuisine: 'chinese', rating: 3.9, time: '40-50 min', price: '₹200', image: 'https://images.unsplash.com/photo-1526318896980-cf78c088247c?q=80&w=500&auto=format&fit=crop', description: 'Spicy noodles with schezwan sauce.' },

  // North Indian (8 items)
  { id: 5, name: 'Butter Chicken', cuisine: 'north-indian', rating: 4.6, time: '40-50 min', price: '₹350', image: 'https://images.unsplash.com/photo-1585937421612-70a008356f36?q=80&w=500&auto=format&fit=crop', description: 'Creamy tomato curry with chicken.' },
  { id: 501, name: 'Dal Makhani', cuisine: 'north-indian', rating: 4.5, time: '35-45 min', price: '₹250', image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?q=80&w=500&auto=format&fit=crop', description: 'Black lentils cooked with butter and cream.' },
  { id: 502, name: 'Paneer Tikka Masala', cuisine: 'north-indian', rating: 4.4, time: '40-50 min', price: '₹300', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=500&auto=format&fit=crop', description: 'Grilled paneer in spicy gravy.' },
  { id: 503, name: 'Naan Bread Basket', cuisine: 'north-indian', rating: 4.3, time: '30-40 min', price: '₹150', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=500&auto=format&fit=crop', description: 'Assortment of butter, garlic, and plain naan.' },
  { id: 504, name: 'Chole Bhature', cuisine: 'north-indian', rating: 4.2, time: '35-45 min', price: '₹180', image: 'https://images.unsplash.com/photo-1605860131744-14330116891c?q=80&w=500&auto=format&fit=crop', description: 'Spicy chickpeas with fried bread.' },
  { id: 505, name: 'Palak Paneer', cuisine: 'north-indian', rating: 4.1, time: '25-35 min', price: '₹260', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=500&auto=format&fit=crop', description: 'Cottage cheese in spinach gravy.' },
  { id: 506, name: 'Rajma Chawal', cuisine: 'north-indian', rating: 4.0, time: '30-40 min', price: '₹160', image: 'https://images.unsplash.com/photo-1606491956689-2ea28c674675?q=80&w=500&auto=format&fit=crop', description: 'Kidney beans curry with rice.' },
  { id: 507, name: 'Tandoori Chicken', cuisine: 'north-indian', rating: 4.7, time: '45-55 min', price: '₹400', image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?q=80&w=500&auto=format&fit=crop', description: 'Roasted chicken marinated in yogurt and spices.' },

  // South Indian (8 items)
  { id: 6, name: 'Masala Dosa', cuisine: 'south-indian', rating: 4.2, time: '20-30 min', price: '₹120', image: 'https://images.unsplash.com/photo-1589301760014-d929645e3b8c?q=80&w=500&auto=format&fit=crop', description: 'Crispy crepe filled with potato masala.' },
  { id: 601, name: 'Idli Sambar', cuisine: 'south-indian', rating: 4.5, time: '25-35 min', price: '₹80', image: 'https://images.unsplash.com/photo-1589301760014-d929645e3b8c?q=80&w=500&auto=format&fit=crop', description: 'Steamed rice cakes with lentil stew.' },
  { id: 602, name: 'Vada Sambar', cuisine: 'south-indian', rating: 4.3, time: '20-30 min', price: '₹90', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=500&auto=format&fit=crop', description: 'Fried lentil donuts with sambar.' },
  { id: 603, name: 'Uttapam', cuisine: 'south-indian', rating: 4.4, time: '15-25 min', price: '₹110', image: 'https://images.unsplash.com/photo-1589301760014-d929645e3b8c?q=80&w=500&auto=format&fit=crop', description: 'Thick pancake with toppings.' },
  { id: 604, name: 'Rava Dosa', cuisine: 'south-indian', rating: 4.1, time: '20-30 min', price: '₹130', image: 'https://images.unsplash.com/photo-1630384060421-a4323ce5663d?q=80&w=500&auto=format&fit=crop', description: 'Crispy semolina crepe.' },
  { id: 605, name: 'Pongal', cuisine: 'south-indian', rating: 4.6, time: '25-35 min', price: '₹100', image: 'https://images.unsplash.com/photo-1589301760014-d929645e3b8c?q=80&w=500&auto=format&fit=crop', description: 'Savory rice and lentil porridge.' },
  { id: 606, name: 'Lemon Rice', cuisine: 'south-indian', rating: 4.2, time: '30-40 min', price: '₹90', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=500&auto=format&fit=crop', description: 'Tangy lemon flavored rice.' },
  { id: 607, name: 'Curd Rice', cuisine: 'south-indian', rating: 4.0, time: '25-35 min', price: '₹80', image: 'https://images.unsplash.com/photo-1589301760014-d929645e3b8c?q=80&w=500&auto=format&fit=crop', description: 'Comforting yogurt rice.' },

  // Healthy (8 items)
  { id: 7, name: 'Greek Salad', cuisine: 'healthy', rating: 4.7, time: '15-25 min', price: '₹250', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=500&auto=format&fit=crop', description: 'Fresh veggies with feta cheese.' },
  { id: 701, name: 'Quinoa Bowl', cuisine: 'healthy', rating: 4.3, time: '15-25 min', price: '₹300', image: 'https://images.unsplash.com/photo-1509722747741-0903d005d2eb?q=80&w=500&auto=format&fit=crop', description: 'Healthy quinoa with roasted veggies.' },
  { id: 702, name: 'Grilled Chicken Salad', cuisine: 'healthy', rating: 4.4, time: '20-30 min', price: '₹280', image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=500&auto=format&fit=crop', description: 'Protein-packed salad.' },
  { id: 703, name: 'Fruit Bowl', cuisine: 'healthy', rating: 4.5, time: '10-20 min', price: '₹150', image: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?q=80&w=500&auto=format&fit=crop', description: 'Seasonal fresh fruits.' },
  { id: 704, name: 'Avocado Toast', cuisine: 'healthy', rating: 4.2, time: '20-30 min', price: '₹220', image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?q=80&w=500&auto=format&fit=crop', description: 'Smashed avocado on sourdough.' },
  { id: 705, name: 'Green Smoothie', cuisine: 'healthy', rating: 4.6, time: '30-40 min', price: '₹180', image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=500&auto=format&fit=crop', description: 'Spinach, apple, and ginger blend.' },
  { id: 706, name: 'Tofu Stir Fry', cuisine: 'healthy', rating: 4.1, time: '25-35 min', price: '₹260', image: 'https://images.unsplash.com/photo-1511690656952-34342d5c71df?q=80&w=500&auto=format&fit=crop', description: 'Vegan tofu with veggies.' },
  { id: 707, name: 'Oatmeal Bowl', cuisine: 'healthy', rating: 4.0, time: '20-30 min', price: '₹140', image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=500&auto=format&fit=crop', description: 'Warm oats with berries.' },

  // Desserts (8 items)
  { id: 8, name: 'Chocolate Lava Cake', cuisine: 'dessert', rating: 4.8, time: '10-20 min', price: '₹150', image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=500&auto=format&fit=crop', description: 'Molten chocolate center cake.' },
  { id: 801, name: 'Ice Cream Sundae', cuisine: 'dessert', rating: 4.5, time: '10-20 min', price: '₹180', image: 'https://images.unsplash.com/photo-1560008581-09826d1de69e?q=80&w=500&auto=format&fit=crop', description: 'Three scoops with toppings.' },
  { id: 802, name: 'Waffle with Nutella', cuisine: 'dessert', rating: 4.6, time: '15-25 min', price: '₹200', image: 'https://images.unsplash.com/photo-1561563577-c93d9b4b0365?q=80&w=500&auto=format&fit=crop', description: 'Crispy waffle with hazelnut spread.' },
  { id: 803, name: 'Brownie', cuisine: 'dessert', rating: 4.4, time: '20-30 min', price: '₹120', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=500&auto=format&fit=crop', description: 'Fudgy chocolate brownie.' },
  { id: 804, name: 'Donuts (Box of 4)', cuisine: 'dessert', rating: 4.3, time: '15-25 min', price: '₹250', image: 'https://images.unsplash.com/photo-1551024601-562963525638?q=80&w=500&auto=format&fit=crop', description: 'Glazed and filled donuts.' },
  { id: 805, name: 'Gulab Jamun', cuisine: 'dessert', rating: 4.7, time: '10-20 min', price: '₹100', image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?q=80&w=500&auto=format&fit=crop', description: 'Soft milk dumplings in syrup.' },
  { id: 806, name: 'Fruit Tart', cuisine: 'dessert', rating: 4.2, time: '15-25 min', price: '₹160', image: 'https://images.unsplash.com/photo-1579306194872-64d3b7bac4c2?q=80&w=500&auto=format&fit=crop', description: 'Pastry shell with custard and fruit.' },
  { id: 807, name: 'Cheesecake Slice', cuisine: 'dessert', rating: 4.1, time: '20-30 min', price: '₹220', image: 'https://images.unsplash.com/photo-1469533778471-92a68acc3633?q=80&w=500&auto=format&fit=crop', description: 'Classic NY style cheesecake.' },
];

const FoodPage = ({ onAddToCart, onUpdateQuantity, cartItems }) => {
  const [activeCuisine, setActiveCuisine] = useState('all');
  
  // Scroll to top when activeCuisine changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeCuisine]);

  // Persist active cuisine to localStorage
  useEffect(() => {
    const saved = localStorage.getItem('ecomm_active_cuisine');
    if (saved) setActiveCuisine(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem('ecomm_active_cuisine', activeCuisine);
  }, [activeCuisine]);

  const filteredItems = activeCuisine === 'all' 
    ? FOOD_ITEMS 
    : FOOD_ITEMS.filter(item => item.cuisine === activeCuisine);

  const getQuantity = (itemId) => {
    if (!cartItems) return 0;
    const item = cartItems.find(i => i.id === itemId);
    return item ? item.quantity || 1 : 0;
  };

  return (
    <div className="flex min-h-screen bg-white dark:bg-[#0a0a0a] pt-20 transition-colors duration-300">
      {/* Left Sidebar - Fixed */}
      <div className="w-64 fixed top-20 bottom-0 overflow-y-auto border-r border-gray-200 dark:border-white/5 bg-white dark:bg-[#0a0a0a] z-10 hidden lg:block custom-scrollbar transition-colors">
        <div className="p-4">
          <h2 className="text-sm font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-4 px-2">Cuisines</h2>
          <div className="space-y-1">
            {CUISINES.map((cuisine) => (
              <button
                key={cuisine.id}
                onClick={() => setActiveCuisine(cuisine.id)}
                className={`
                  w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200
                  ${activeCuisine === cuisine.id 
                    ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/25' 
                    : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 hover:text-primary dark:hover:text-white'}
                `}
              >
                <span>{cuisine.name}</span>
                <span className={`text-xs ${activeCuisine === cuisine.id ? 'text-white/80' : 'text-gray-400 dark:text-gray-600'}`}>
                  {cuisine.id === 'all' ? FOOD_ITEMS.length : FOOD_ITEMS.filter(i => i.cuisine === cuisine.id).length}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content - Right Side */}
      <div className="flex-1 lg:ml-64 p-4 md:p-8">
        
        {/* Module Title */}
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">Food Delivery</h1>

        {/* Promotional Banner */}
        <div className="relative w-full h-48 md:h-64 rounded-3xl overflow-hidden mb-8 shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-90"></div>
          <img 
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop" 
            alt="Food Banner" 
            className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-6 md:p-10">
            <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider mb-3 border border-white/10">
              Free Delivery
            </span>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">
              Craving Something Delicious?
            </h1>
            <p className="text-white/80 text-lg max-w-xl">
              Order from top restaurants near you and get up to 50% off on your first order.
            </p>
          </div>
        </div>

        {/* Cuisine Title & Count */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              {CUISINES.find(c => c.id === activeCuisine)?.name}
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              {filteredItems.length} Dishes near you
            </p>
          </div>
          <div className="flex gap-2">
            <button className="p-2 rounded-lg bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-white/10 transition-colors">
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Food Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-12">
          {filteredItems.map((item) => {
            const qty = getQuantity(item.id);
            return (
              <div 
                key={item.id}
                className="group bg-white dark:bg-white/5 border border-gray-200 dark:border-white/5 rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300 hover:bg-gray-50 dark:hover:bg-white/10 hover:shadow-xl hover:shadow-primary/10"
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 px-2 py-1 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-secondary" />
                    <span className="text-xs font-bold text-white">{item.time}</span>
                  </div>
                  <div className="absolute bottom-0 inset-x-0 h-1/2 bg-gradient-to-t from-black/90 to-transparent"></div>
                </div>
                
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-secondary transition-colors line-clamp-1">
                      {item.name}
                    </h3>
                    <div className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-green-500/20 border border-green-500/30">
                      <span className="text-xs font-bold text-green-500 dark:text-green-400">{item.rating}</span>
                      <Star className="w-3 h-3 text-green-500 dark:text-green-400 fill-current" />
                    </div>
                  </div>
                  
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-3 line-clamp-2">{item.description}</p>
                  
                  <div className="h-px w-full bg-gray-200 dark:bg-white/5 mb-3"></div>

                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-gray-900 dark:text-white">{item.price}</span>
                    
                    {qty === 0 ? (
                      <button 
                        onClick={() => onAddToCart && onAddToCart(item)}
                        className="h-9 px-4 bg-gradient-to-r from-primary to-secondary text-white rounded-lg flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider hover:shadow-lg hover:shadow-primary/40 transition-all active:scale-95"
                      >
                        <Plus size={14} /> Add
                      </button>
                    ) : (
                      <div className="flex items-center bg-green-500/10 rounded-lg border border-green-500/20 overflow-hidden h-9">
                        <button 
                          onClick={() => onUpdateQuantity(item.id, qty - 1)}
                          className="w-8 h-full flex items-center justify-center text-green-500 hover:bg-green-500/20 transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 h-full flex items-center justify-center text-gray-900 dark:text-white text-sm font-bold border-x border-green-500/20">
                          {qty}
                        </span>
                        <button 
                          onClick={() => onUpdateQuantity(item.id, qty + 1)}
                          className="w-8 h-full flex items-center justify-center text-green-500 hover:bg-green-500/20 transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FoodPage;
