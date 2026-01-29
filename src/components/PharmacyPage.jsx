import React, { useState, useEffect } from 'react';
import { Search, Plus, Minus, Check, Clock, ShieldCheck, Percent, ChevronRight, ChevronLeft, Star, MapPin } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const PHARMACY_CATEGORIES = [
  { id: 'popular', name: 'Popular', icon: '🔥' },
  { id: 'allergy', name: 'Allergy & Sinus', icon: '🤧' },
  { id: 'cold-flu', name: 'Cold & Flu', icon: '🤒' },
  { id: 'pain', name: 'Pain Relief', icon: '💊' },
  { id: 'vitamins', name: 'Vitamins', icon: '🧴' },
  { id: 'first-aid', name: 'First Aid', icon: '🩹' },
  { id: 'baby', name: 'Baby Care', icon: '👶' },
  { id: 'skin', name: 'Skin Care', icon: '✨' },
];

const MOCK_PHARMACY_PRODUCTS = [
  // Popular
  { id: 'p1', name: 'Paracetamol 500mg', price: '₹30', originalPrice: '₹40', category: 'popular', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=500&auto=format&fit=crop' },
  { id: 'p2', name: 'Vitamin C Tablets', price: '₹150', category: 'popular', image: 'https://images.unsplash.com/photo-1550572017-4fcdbb56020e?q=80&w=500&auto=format&fit=crop' },
  { id: 'p3', name: 'Digital Thermometer', price: '₹250', category: 'popular', image: 'https://images.unsplash.com/photo-1584036561566-b937441273b4?q=80&w=500&auto=format&fit=crop' },
  { id: 'p4', name: 'Face Masks (N95)', price: '₹100', category: 'popular', image: 'https://images.unsplash.com/photo-1585842378054-ee2a52f94ba2?q=80&w=500&auto=format&fit=crop' },
  { id: 'p5', name: 'Hand Sanitizer', price: '₹50', category: 'popular', image: 'https://images.unsplash.com/photo-1584483766114-2cea6facb57c?q=80&w=500&auto=format&fit=crop' },
  { id: 'p6', name: 'Bandage Roll', price: '₹40', category: 'popular', image: 'https://images.unsplash.com/photo-1583947581924-860bda6a26fc?q=80&w=500&auto=format&fit=crop' },
  { id: 'p7', name: 'Cough Syrup', price: '₹120', category: 'popular', image: 'https://images.unsplash.com/photo-1631549916768-4119b2d3f9e2?q=80&w=500&auto=format&fit=crop' },
  { id: 'p8', name: 'Antiseptic Liquid', price: '₹85', category: 'popular', image: 'https://images.unsplash.com/photo-1616763355603-9755a640a287?q=80&w=500&auto=format&fit=crop' },

  // Allergy
  { id: 'a1', name: 'Cetirizine 10mg', price: '₹45', category: 'allergy', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=500&auto=format&fit=crop' },
  { id: 'a2', name: 'Nasal Spray', price: '₹180', category: 'allergy', image: 'https://images.unsplash.com/photo-1631549916768-4119b2d3f9e2?q=80&w=500&auto=format&fit=crop' },
  { id: 'a3', name: 'Eye Drops', price: '₹60', category: 'allergy', image: 'https://images.unsplash.com/photo-1585842378054-ee2a52f94ba2?q=80&w=500&auto=format&fit=crop' },
  { id: 'a4', name: 'Anti-Allergy Cream', price: '₹90', category: 'allergy', image: 'https://images.unsplash.com/photo-1556228720-1957be83f31a?q=80&w=500&auto=format&fit=crop' },
  { id: 'a5', name: 'Loratadine Tablets', price: '₹55', category: 'allergy', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=500&auto=format&fit=crop' },
  { id: 'a6', name: 'Sinus Relief', price: '₹75', category: 'allergy', image: 'https://images.unsplash.com/photo-1550572017-4fcdbb56020e?q=80&w=500&auto=format&fit=crop' },
  { id: 'a7', name: 'Dust Mite Spray', price: '₹200', category: 'allergy', image: 'https://images.unsplash.com/photo-1585837575652-2c96204f3e63?q=80&w=500&auto=format&fit=crop' },
  { id: 'a8', name: 'Inhaler', price: '₹250', category: 'allergy', image: 'https://images.unsplash.com/photo-1584036561566-b937441273b4?q=80&w=500&auto=format&fit=crop' },

  // Cold & Flu
  { id: 'c1', name: 'Vaporub', price: '₹50', category: 'cold-flu', image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?q=80&w=500&auto=format&fit=crop' },
  { id: 'c2', name: 'Cold Relief Tablets', price: '₹60', category: 'cold-flu', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=500&auto=format&fit=crop' },
  { id: 'c3', name: 'Honey Ginger Syrup', price: '₹110', category: 'cold-flu', image: 'https://images.unsplash.com/photo-1631549916768-4119b2d3f9e2?q=80&w=500&auto=format&fit=crop' },
  { id: 'c4', name: 'Steam Inhaler', price: '₹300', category: 'cold-flu', image: 'https://images.unsplash.com/photo-1584036561566-b937441273b4?q=80&w=500&auto=format&fit=crop' },
  { id: 'c5', name: 'Throat Lozenges', price: '₹30', category: 'cold-flu', image: 'https://images.unsplash.com/photo-1550572017-4fcdbb56020e?q=80&w=500&auto=format&fit=crop' },
  { id: 'c6', name: 'Vitamin C Chewables', price: '₹140', category: 'cold-flu', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=500&auto=format&fit=crop' },
  { id: 'c7', name: 'Immunity Booster', price: '₹220', category: 'cold-flu', image: 'https://images.unsplash.com/photo-1550572017-4fcdbb56020e?q=80&w=500&auto=format&fit=crop' },
  { id: 'c8', name: 'Nasal Strips', price: '₹90', category: 'cold-flu', image: 'https://images.unsplash.com/photo-1583947581924-860bda6a26fc?q=80&w=500&auto=format&fit=crop' },

  // Pain Relief
  { id: 'pr1', name: 'Pain Relief Gel', price: '₹80', category: 'pain', image: 'https://images.unsplash.com/photo-1556228720-1957be83f31a?q=80&w=500&auto=format&fit=crop' },
  { id: 'pr2', name: 'Ibuprofen 400mg', price: '₹40', category: 'pain', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=500&auto=format&fit=crop' },
  { id: 'pr3', name: 'Heat Patch', price: '₹120', category: 'pain', image: 'https://images.unsplash.com/photo-1583947581924-860bda6a26fc?q=80&w=500&auto=format&fit=crop' },
  { id: 'pr4', name: 'Muscle Spray', price: '₹150', category: 'pain', image: 'https://images.unsplash.com/photo-1616763355603-9755a640a287?q=80&w=500&auto=format&fit=crop' },
  { id: 'pr5', name: 'Headache Balm', price: '₹35', category: 'pain', image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?q=80&w=500&auto=format&fit=crop' },
  { id: 'pr6', name: 'Knee Support', price: '₹300', category: 'pain', image: 'https://images.unsplash.com/photo-1584036561566-b937441273b4?q=80&w=500&auto=format&fit=crop' },
  { id: 'pr7', name: 'Hot Water Bag', price: '₹250', category: 'pain', image: 'https://images.unsplash.com/photo-1584036561566-b937441273b4?q=80&w=500&auto=format&fit=crop' },
  { id: 'pr8', name: 'Aspirin', price: '₹20', category: 'pain', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=500&auto=format&fit=crop' },

  // Vitamins
  { id: 'v1', name: 'Multivitamins', price: '₹350', category: 'vitamins', image: 'https://images.unsplash.com/photo-1550572017-4fcdbb56020e?q=80&w=500&auto=format&fit=crop' },
  { id: 'v2', name: 'Calcium Tablets', price: '₹180', category: 'vitamins', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=500&auto=format&fit=crop' },
  { id: 'v3', name: 'Fish Oil Omega-3', price: '₹400', category: 'vitamins', image: 'https://images.unsplash.com/photo-1550572017-4fcdbb56020e?q=80&w=500&auto=format&fit=crop' },
  { id: 'v4', name: 'Vitamin D3', price: '₹220', category: 'vitamins', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=500&auto=format&fit=crop' },
  { id: 'v5', name: 'B-Complex', price: '₹90', category: 'vitamins', image: 'https://images.unsplash.com/photo-1550572017-4fcdbb56020e?q=80&w=500&auto=format&fit=crop' },
  { id: 'v6', name: 'Iron Supplements', price: '₹160', category: 'vitamins', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=500&auto=format&fit=crop' },
  { id: 'v7', name: 'Biotin Gummies', price: '₹450', category: 'vitamins', image: 'https://images.unsplash.com/photo-1550572017-4fcdbb56020e?q=80&w=500&auto=format&fit=crop' },
  { id: 'v8', name: 'Zinc Tablets', price: '₹120', category: 'vitamins', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=500&auto=format&fit=crop' },

  // First Aid
  { id: 'fa1', name: 'Cotton Wool', price: '₹30', category: 'first-aid', image: 'https://images.unsplash.com/photo-1583947581924-860bda6a26fc?q=80&w=500&auto=format&fit=crop' },
  { id: 'fa2', name: 'Adhesive Tape', price: '₹40', category: 'first-aid', image: 'https://images.unsplash.com/photo-1583947581924-860bda6a26fc?q=80&w=500&auto=format&fit=crop' },
  { id: 'fa3', name: 'Gauze Bandage', price: '₹25', category: 'first-aid', image: 'https://images.unsplash.com/photo-1583947581924-860bda6a26fc?q=80&w=500&auto=format&fit=crop' },
  { id: 'fa4', name: 'Hydrogen Peroxide', price: '₹50', category: 'first-aid', image: 'https://images.unsplash.com/photo-1616763355603-9755a640a287?q=80&w=500&auto=format&fit=crop' },
  { id: 'fa5', name: 'Scissors', price: '₹80', category: 'first-aid', image: 'https://images.unsplash.com/photo-1584036561566-b937441273b4?q=80&w=500&auto=format&fit=crop' },
  { id: 'fa6', name: 'Crepe Bandage', price: '₹90', category: 'first-aid', image: 'https://images.unsplash.com/photo-1583947581924-860bda6a26fc?q=80&w=500&auto=format&fit=crop' },
  { id: 'fa7', name: 'Burn Cream', price: '₹60', category: 'first-aid', image: 'https://images.unsplash.com/photo-1556228720-1957be83f31a?q=80&w=500&auto=format&fit=crop' },
  { id: 'fa8', name: 'Tweezers', price: '₹40', category: 'first-aid', image: 'https://images.unsplash.com/photo-1584036561566-b937441273b4?q=80&w=500&auto=format&fit=crop' },

  // Baby
  { id: 'b1', name: 'Diapers (Pack of 10)', price: '₹200', category: 'baby', image: 'https://images.unsplash.com/photo-1556228720-1957be83f31a?q=80&w=500&auto=format&fit=crop' },
  { id: 'b2', name: 'Baby Wipes', price: '₹150', category: 'baby', image: 'https://images.unsplash.com/photo-1556228720-1957be83f31a?q=80&w=500&auto=format&fit=crop' },
  { id: 'b3', name: 'Baby Lotion', price: '₹180', category: 'baby', image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?q=80&w=500&auto=format&fit=crop' },
  { id: 'b4', name: 'Baby Powder', price: '₹120', category: 'baby', image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?q=80&w=500&auto=format&fit=crop' },
  { id: 'b5', name: 'Baby Oil', price: '₹160', category: 'baby', image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?q=80&w=500&auto=format&fit=crop' },
  { id: 'b6', name: 'Teething Ring', price: '₹90', category: 'baby', image: 'https://images.unsplash.com/photo-1584036561566-b937441273b4?q=80&w=500&auto=format&fit=crop' },
  { id: 'b7', name: 'Baby Soap', price: '₹70', category: 'baby', image: 'https://images.unsplash.com/photo-1600857062241-98e5dba7f214?q=80&w=500&auto=format&fit=crop' },
  { id: 'b8', name: 'Diaper Rash Cream', price: '₹130', category: 'baby', image: 'https://images.unsplash.com/photo-1556228720-1957be83f31a?q=80&w=500&auto=format&fit=crop' },

  // Skin
  { id: 's1', name: 'Moisturizer', price: '₹250', category: 'skin', image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?q=80&w=500&auto=format&fit=crop' },
  { id: 's2', name: 'Sunscreen SPF 50', price: '₹350', category: 'skin', image: 'https://images.unsplash.com/photo-1556228720-1957be83f31a?q=80&w=500&auto=format&fit=crop' },
  { id: 's3', name: 'Acne Cream', price: '₹180', category: 'skin', image: 'https://images.unsplash.com/photo-1556228720-1957be83f31a?q=80&w=500&auto=format&fit=crop' },
  { id: 's4', name: 'Face Serum', price: '₹450', category: 'skin', image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?q=80&w=500&auto=format&fit=crop' },
  { id: 's5', name: 'Lip Balm', price: '₹50', category: 'skin', image: 'https://images.unsplash.com/photo-1556228720-1957be83f31a?q=80&w=500&auto=format&fit=crop' },
  { id: 's6', name: 'Hand Cream', price: '₹120', category: 'skin', image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?q=80&w=500&auto=format&fit=crop' },
  { id: 's7', name: 'Aloe Vera Gel', price: '₹150', category: 'skin', image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?q=80&w=500&auto=format&fit=crop' },
  { id: 's8', name: 'Sheet Mask', price: '₹99', category: 'skin', image: 'https://images.unsplash.com/photo-1556228720-1957be83f31a?q=80&w=500&auto=format&fit=crop' },
];

const PharmacyPage = ({ onAddToCart, onUpdateQuantity, cartItems }) => {
  const [activeCategory, setActiveCategory] = useState('popular');
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname, activeCategory]);

  const filteredProducts = MOCK_PHARMACY_PRODUCTS.filter(p => p.category === activeCategory);

  const getQuantity = (productId) => {
    if (!cartItems) return 0;
    const item = cartItems.find(item => item.id === productId);
    return item ? item.quantity || 1 : 0;
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black pt-20 px-4 md:px-6 flex gap-8 relative transition-colors duration-300">
      
      {/* Left Sidebar - Categories */}
      <div className="hidden md:flex flex-col w-64 shrink-0 space-y-2 py-6 sticky top-20 h-[calc(100vh-5rem)] overflow-y-auto">
        <h3 className="text-gray-400 dark:text-gray-500 text-xs font-bold uppercase tracking-wider px-4 mb-4">Categories</h3>
        {PHARMACY_CATEGORIES.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`
              w-full flex items-center gap-3 px-4 py-3 rounded-r-full transition-all duration-200 group relative border-l-4
              ${activeCategory === cat.id 
                ? 'bg-gradient-to-r from-primary/10 dark:from-primary/20 to-transparent border-primary text-primary dark:text-white' 
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-white hover:bg-gray-50 dark:hover:bg-white/5'}
            `}
          >
            <span className="text-xl">{cat.icon}</span>
            <div className="text-left">
              <span className={`block text-sm font-medium ${activeCategory === cat.id ? 'text-primary dark:text-white' : 'text-gray-600 dark:text-gray-400 group-hover:text-primary dark:group-hover:text-white'}`}>
                {cat.name}
              </span>
              <span className="text-[10px] text-gray-400 dark:text-gray-600">
                 {MOCK_PHARMACY_PRODUCTS.filter(p => p.category === cat.id).length} items
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Main Content */}
      <div className="flex-1 py-6 min-w-0 pb-20">
        <div className="space-y-8">
          
          {/* Module Title */}
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">Pharmacy</h1>

          {/* Banner */}
          <div className="relative w-full h-48 md:h-64 rounded-3xl overflow-hidden mb-8 shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-r from-[#3f37c9] to-[#f72585] opacity-90"></div>
            <img 
              src="https://images.unsplash.com/photo-1631549916768-4119b2d3f9e2?q=80&w=1200&auto=format&fit=crop" 
              alt="Pharmacy Banner" 
              className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-6 md:p-10">
              <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider mb-3 border border-white/10">
                Trusted Care
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-2">
                Your Health, Our Priority
              </h2>
              <p className="text-white/80 text-lg max-w-xl">
                Get medicines delivered in 15 minutes.
              </p>
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredProducts.map(product => {
              const qty = getQuantity(product.id);
              return (
                <div key={product.id} className="group relative bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-4 hover:bg-gray-50 dark:hover:bg-white/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/20">
                  <div className="relative aspect-square mb-3 overflow-hidden rounded-xl bg-gray-100 dark:bg-black/20">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  
                  <h3 className="text-gray-900 dark:text-white font-medium truncate mb-1">{product.name}</h3>
                  <div className="flex flex-col gap-2">
                    <div className="flex flex-col">
                      <span className="text-lg font-bold text-gray-900 dark:text-white">{product.price}</span>
                      {product.originalPrice && (
                        <span className="text-xs text-gray-500 line-through">{product.originalPrice}</span>
                      )}
                    </div>
                    
                    {qty === 0 ? (
                      <button 
                        onClick={() => onAddToCart && onAddToCart(product)}
                        className="w-full h-9 bg-gradient-to-r from-primary to-secondary text-white rounded-lg flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider hover:shadow-lg hover:shadow-primary/40 transition-all active:scale-95"
                      >
                        <Plus size={14} /> Add
                      </button>
                    ) : (
                      <div className="flex items-center bg-green-500/10 rounded-lg border border-green-500/20 overflow-hidden h-9">
                        <button 
                          onClick={() => onUpdateQuantity(product.id, qty - 1)}
                          className="w-8 h-full flex items-center justify-center text-green-500 hover:bg-green-500/20 transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="flex-1 h-full flex items-center justify-center text-gray-900 dark:text-white text-sm font-bold border-x border-green-500/20">
                          {qty}
                        </span>
                        <button 
                          onClick={() => onUpdateQuantity(product.id, qty + 1)}
                          className="w-8 h-full flex items-center justify-center text-green-500 hover:bg-green-500/20 transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Recommended Stores (Mock) */}
          <div className="mt-12">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Recommended Pharmacies</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-4 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 p-4 rounded-xl hover:bg-gray-50 dark:hover:bg-white/10 transition-colors cursor-pointer">
                  <div className="w-12 h-12 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center text-2xl">
                    🏥
                  </div>
                  <div>
                    <h4 className="text-gray-900 dark:text-white font-bold">Apollo Pharmacy</h4>
                    <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                      <span className="flex items-center gap-1 text-green-500 dark:text-green-400"><Star size={10} fill="currentColor" /> 4.8</span>
                      <span>•</span>
                      <span>1.2 km</span>
                      <span>•</span>
                      <span>10 mins</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PharmacyPage;
