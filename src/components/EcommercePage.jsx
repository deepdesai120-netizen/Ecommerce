import React, { useState, useEffect } from 'react';
import { Search, ChevronRight, ChevronLeft, Star, ShoppingCart } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const CATEGORIES = [
  { id: 'electronics', name: 'Electronics', icon: '📱' },
  { id: 'fashion', name: 'Fashion', icon: '👕' },
  { id: 'home', name: 'Home & Living', icon: '🏠' },
  { id: 'beauty', name: 'Beauty', icon: '💄' },
  { id: 'toys', name: 'Toys & Games', icon: '🎮' },
  { id: 'books', name: 'Books', icon: '📚' },
  { id: 'sports', name: 'Sports', icon: '⚽' },
  { id: 'automotive', name: 'Automotive', icon: '🚗' },
];

const MOCK_PRODUCTS = [
  // Electronics (8 items)
  { id: 'e1', name: 'Wireless Headphones', price: '₹2,499', originalPrice: '₹4,999', category: 'electronics', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=500&auto=format&fit=crop' },
  { id: 'e2', name: 'Smart Watch', price: '₹3,999', originalPrice: '₹6,999', category: 'electronics', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=500&auto=format&fit=crop' },
  { id: 'e3', name: 'Bluetooth Speaker', price: '₹1,999', category: 'electronics', image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?q=80&w=500&auto=format&fit=crop' },
  { id: 'e4', name: 'Power Bank 20000mAh', price: '₹1,499', category: 'electronics', image: 'https://images.unsplash.com/photo-1609592424363-22879509426f?q=80&w=500&auto=format&fit=crop' },
  { id: 'e5', name: 'Wireless Mouse', price: '₹699', category: 'electronics', image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?q=80&w=500&auto=format&fit=crop' },
  { id: 'e6', name: 'Mechanical Keyboard', price: '₹4,499', category: 'electronics', image: 'https://images.unsplash.com/photo-1587829741301-dc798b91a603?q=80&w=500&auto=format&fit=crop' },
  { id: 'e7', name: 'Earbuds', price: '₹1,299', category: 'electronics', image: 'https://images.unsplash.com/photo-1572569028738-411a29630962?q=80&w=500&auto=format&fit=crop' },
  { id: 'e8', name: 'Tablet Stand', price: '₹499', category: 'electronics', image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=500&auto=format&fit=crop' },

  // Fashion (8 items)
  { id: 'f1', name: 'Cotton T-Shirt', price: '₹499', category: 'fashion', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=500&auto=format&fit=crop' },
  { id: 'f2', name: 'Denim Jeans', price: '₹1,499', category: 'fashion', image: 'https://images.unsplash.com/photo-1542272617-08f08630329e?q=80&w=500&auto=format&fit=crop' },
  { id: 'f3', name: 'Sneakers', price: '₹2,999', category: 'fashion', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=500&auto=format&fit=crop' },
  { id: 'f4', name: 'Casual Shirt', price: '₹899', category: 'fashion', image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=500&auto=format&fit=crop' },
  { id: 'f5', name: 'Summer Dress', price: '₹1,299', category: 'fashion', image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=500&auto=format&fit=crop' },
  { id: 'f6', name: 'Sunglasses', price: '₹999', category: 'fashion', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=500&auto=format&fit=crop' },
  { id: 'f7', name: 'Leather Wallet', price: '₹799', category: 'fashion', image: 'https://images.unsplash.com/photo-1627123424574-18bd75f3194c?q=80&w=500&auto=format&fit=crop' },
  { id: 'f8', name: 'Cap', price: '₹399', category: 'fashion', image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=500&auto=format&fit=crop' },

  // Home (8 items)
  { id: 'h1', name: 'Ceramic Vase', price: '₹899', category: 'home', image: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?q=80&w=500&auto=format&fit=crop' },
  { id: 'h2', name: 'Wall Clock', price: '₹1,299', category: 'home', image: 'https://images.unsplash.com/photo-1563861826100-9cb868c62174?q=80&w=500&auto=format&fit=crop' },
  { id: 'h3', name: 'Throw Pillow', price: '₹499', category: 'home', image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e6?q=80&w=500&auto=format&fit=crop' },
  { id: 'h4', name: 'Table Lamp', price: '₹1,499', category: 'home', image: 'https://images.unsplash.com/photo-1507473888900-52e1ad145924?q=80&w=500&auto=format&fit=crop' },
  { id: 'h5', name: 'Plant Pot', price: '₹399', category: 'home', image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?q=80&w=500&auto=format&fit=crop' },
  { id: 'h6', name: 'Bed Sheet Set', price: '₹1,999', category: 'home', image: 'https://images.unsplash.com/photo-1522771753035-0a153643fbf4?q=80&w=500&auto=format&fit=crop' },
  { id: 'h7', name: 'Scented Candle', price: '₹599', category: 'home', image: 'https://images.unsplash.com/photo-1572202063856-b91f0a57581d?q=80&w=500&auto=format&fit=crop' },
  { id: 'h8', name: 'Photo Frame', price: '₹299', category: 'home', image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?q=80&w=500&auto=format&fit=crop' },

  // Beauty (8 items)
  { id: 'b1', name: 'Lipstick', price: '₹499', category: 'beauty', image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=500&auto=format&fit=crop' },
  { id: 'b2', name: 'Face Serum', price: '₹899', category: 'beauty', image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=500&auto=format&fit=crop' },
  { id: 'b3', name: 'Perfume', price: '₹1,499', category: 'beauty', image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=500&auto=format&fit=crop' },
  { id: 'b4', name: 'Makeup Brush Set', price: '₹799', category: 'beauty', image: 'https://images.unsplash.com/photo-1596462502278-27bfdd403cc2?q=80&w=500&auto=format&fit=crop' },
  { id: 'b5', name: 'Face Mask', price: '₹199', category: 'beauty', image: 'https://images.unsplash.com/photo-1546862412-1e796035c9f5?q=80&w=500&auto=format&fit=crop' },
  { id: 'b6', name: 'Hair Dryer', price: '₹1,999', category: 'beauty', image: 'https://images.unsplash.com/photo-1522338140262-f46f5913618a?q=80&w=500&auto=format&fit=crop' },
  { id: 'b7', name: 'Nail Polish', price: '₹149', category: 'beauty', image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=500&auto=format&fit=crop' },
  { id: 'b8', name: 'Moisturizer', price: '₹399', category: 'beauty', image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?q=80&w=500&auto=format&fit=crop' },

  // Toys (8 items)
  { id: 't1', name: 'Action Figure', price: '₹599', category: 'toys', image: 'https://images.unsplash.com/photo-1608354580875-30bd4168b351?q=80&w=500&auto=format&fit=crop' },
  { id: 't2', name: 'Building Blocks', price: '₹999', category: 'toys', image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?q=80&w=500&auto=format&fit=crop' },
  { id: 't3', name: 'Plush Bear', price: '₹499', category: 'toys', image: 'https://images.unsplash.com/photo-1559454403-b8fb9a180288?q=80&w=500&auto=format&fit=crop' },
  { id: 't4', name: 'Remote Car', price: '₹1,499', category: 'toys', image: 'https://images.unsplash.com/photo-1594787318286-3d835c1d207f?q=80&w=500&auto=format&fit=crop' },
  { id: 't5', name: 'Puzzle Set', price: '₹399', category: 'toys', image: 'https://images.unsplash.com/photo-1589807096400-88f45dd91298?q=80&w=500&auto=format&fit=crop' },
  { id: 't6', name: 'Board Game', price: '₹899', category: 'toys', image: 'https://images.unsplash.com/photo-1610890716171-6b1c9f2c9f99?q=80&w=500&auto=format&fit=crop' },
  { id: 't7', name: 'Doll', price: '₹699', category: 'toys', image: 'https://images.unsplash.com/photo-1589330694653-418b7250a51d?q=80&w=500&auto=format&fit=crop' },
  { id: 't8', name: 'Toy Train', price: '₹1,299', category: 'toys', image: 'https://images.unsplash.com/photo-1515524738708-327f6b0033a7?q=80&w=500&auto=format&fit=crop' },

  // Books (8 items)
  { id: 'bk1', name: 'Fiction Bestseller', price: '₹399', category: 'books', image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=500&auto=format&fit=crop' },
  { id: 'bk2', name: 'Self Help Book', price: '₹299', category: 'books', image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=500&auto=format&fit=crop' },
  { id: 'bk3', name: 'Cookbook', price: '₹599', category: 'books', image: 'https://images.unsplash.com/photo-1592496431122-2349e0fbc666?q=80&w=500&auto=format&fit=crop' },
  { id: 'bk4', name: 'Biography', price: '₹499', category: 'books', image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?q=80&w=500&auto=format&fit=crop' },
  { id: 'bk5', name: 'Children\'s Book', price: '₹199', category: 'books', image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=500&auto=format&fit=crop' },
  { id: 'bk6', name: 'Business Book', price: '₹450', category: 'books', image: 'https://images.unsplash.com/photo-1555449377-50993084f331?q=80&w=500&auto=format&fit=crop' },
  { id: 'bk7', name: 'Travel Guide', price: '₹350', category: 'books', image: 'https://images.unsplash.com/photo-1526721940322-10fb6e3ae94a?q=80&w=500&auto=format&fit=crop' },
  { id: 'bk8', name: 'Notebook', price: '₹150', category: 'books', image: 'https://images.unsplash.com/photo-1531346878377-a513bc95f30f?q=80&w=500&auto=format&fit=crop' },

  // Sports (8 items)
  { id: 'sp1', name: 'Yoga Mat', price: '₹699', category: 'sports', image: 'https://images.unsplash.com/photo-1592432678010-aec51986c949?q=80&w=500&auto=format&fit=crop' },
  { id: 'sp2', name: 'Dumbbells (Pair)', price: '₹1,499', category: 'sports', image: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?q=80&w=500&auto=format&fit=crop' },
  { id: 'sp3', name: 'Football', price: '₹899', category: 'sports', image: 'https://images.unsplash.com/photo-1614632537423-1e6c2e7e0aab?q=80&w=500&auto=format&fit=crop' },
  { id: 'sp4', name: 'Water Bottle', price: '₹299', category: 'sports', image: 'https://images.unsplash.com/photo-1602143407151-011141959304?q=80&w=500&auto=format&fit=crop' },
  { id: 'sp5', name: 'Running Shoes', price: '₹2,499', category: 'sports', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=500&auto=format&fit=crop' },
  { id: 'sp6', name: 'Tennis Racket', price: '₹1,999', category: 'sports', image: 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?q=80&w=500&auto=format&fit=crop' },
  { id: 'sp7', name: 'Jump Rope', price: '₹199', category: 'sports', image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=500&auto=format&fit=crop' },
  { id: 'sp8', name: 'Gym Bag', price: '₹799', category: 'sports', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=500&auto=format&fit=crop' },

  // Automotive (8 items)
  { id: 'a1', name: 'Car Charger', price: '₹399', category: 'automotive', image: 'https://images.unsplash.com/photo-1545623358-1979b9409249?q=80&w=500&auto=format&fit=crop' },
  { id: 'a2', name: 'Phone Mount', price: '₹499', category: 'automotive', image: 'https://images.unsplash.com/photo-1516244589218-c0b11c9772a6?q=80&w=500&auto=format&fit=crop' },
  { id: 'a3', name: 'Microfiber Cloth', price: '₹199', category: 'automotive', image: 'https://images.unsplash.com/photo-1562887240-d56637e6f851?q=80&w=500&auto=format&fit=crop' },
  { id: 'a4', name: 'Air Freshener', price: '₹149', category: 'automotive', image: 'https://images.unsplash.com/photo-1585720977464-32b0d0c35470?q=80&w=500&auto=format&fit=crop' },
  { id: 'a5', name: 'Tire Inflator', price: '₹1,299', category: 'automotive', image: 'https://images.unsplash.com/photo-1582239686034-7067d287319c?q=80&w=500&auto=format&fit=crop' },
  { id: 'a6', name: 'Car Wax', price: '₹599', category: 'automotive', image: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=500&auto=format&fit=crop' },
  { id: 'a7', name: 'Dash Cam', price: '₹3,499', category: 'automotive', image: 'https://images.unsplash.com/photo-1508357941501-0924cf3123d4?q=80&w=500&auto=format&fit=crop' },
  { id: 'a8', name: 'Tool Kit', price: '₹1,999', category: 'automotive', image: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?q=80&w=500&auto=format&fit=crop' },
];

const EcommercePage = ({ onAddToCart, cartItems }) => {
  const [activeSubCategory, setActiveSubCategory] = useState('electronics');
  const [searchTerm, setSearchTerm] = useState('');
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeSubCategory, pathname]);

  const filteredProducts = MOCK_PRODUCTS.filter(product => 
    (product.category === activeSubCategory) &&
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white dark:bg-black pt-20 px-4 md:px-6 flex gap-8 relative transition-colors duration-300">
      
      {/* Left Sidebar - Categories */}
      <div className="hidden md:flex flex-col w-64 shrink-0 space-y-2 py-6 sticky top-20 h-[calc(100vh-5rem)] overflow-y-auto scrollbar-hide">
        <h3 className="text-gray-400 dark:text-gray-500 text-xs font-bold uppercase tracking-wider px-4 mb-4">Categories</h3>
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveSubCategory(cat.id)}
            className={`
              w-full flex items-center gap-3 px-4 py-3 rounded-r-full transition-all duration-200 group relative border-l-4
              ${activeSubCategory === cat.id 
                ? 'bg-gradient-to-r from-primary/10 dark:from-primary/20 to-transparent border-primary text-primary dark:text-white' 
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-white hover:bg-gray-50 dark:hover:bg-white/5'}
            `}
          >
            <span className="text-xl">{cat.icon}</span>
            <div className="text-left">
              <span className={`block text-sm font-medium ${activeSubCategory === cat.id ? 'text-primary dark:text-white' : 'text-gray-600 dark:text-gray-400 group-hover:text-primary dark:group-hover:text-white'}`}>
                {cat.name}
              </span>
              <span className="text-[10px] text-gray-400 dark:text-gray-600">
                 {MOCK_PRODUCTS.filter(p => p.category === cat.id).length} items
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Main Content */}
      <div className="flex-1 py-6 min-w-0 pb-20">
        <div className="space-y-8">
          
          {/* Header Title */}
          <div className="flex items-center justify-between px-2">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Ecommerce</h1>
          </div>

          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto mb-8">
            <input 
              type="text"
              placeholder={`Search for products...`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 focus:border-primary/50 focus:bg-white/10 text-gray-900 dark:text-white placeholder-gray-500 outline-none transition-all"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
          </div>

          {/* Banner */}
          <div className="relative w-full rounded-3xl overflow-hidden h-64 md:h-80 group mb-8 shadow-2xl">
             <div className="absolute inset-0 bg-gradient-to-r from-[#3f37c9] to-[#f72585] opacity-90"></div>
             <img 
                src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=1200&auto=format&fit=crop"
                alt="Ecommerce Banner"
                className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-50"
             />
             <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-center text-white z-10">
                <span className="text-xs font-bold tracking-wider uppercase mb-2 opacity-80 border border-white/20 px-3 py-1 rounded-full w-fit bg-white/10 backdrop-blur-md">Premium Collection</span>
                <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">Shop the Best<br/>Deals Online</h2>
                <p className="text-lg opacity-90 max-w-md mb-8">Discover top brands in electronics, fashion, and more.</p>
                <button className="px-6 py-2.5 bg-white text-primary font-bold rounded-full w-fit hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-all transform hover:-translate-y-0.5">
                   Explore Now
                </button>
             </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredProducts.map(product => (
              <div key={product.id} className="group relative bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-4 hover:bg-gray-50 dark:hover:bg-white/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/20">
                <div className="relative aspect-square mb-3 overflow-hidden rounded-xl bg-gray-100 dark:bg-black/20">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                
                <h3 className="text-gray-900 dark:text-white font-medium truncate mb-1">{product.name}</h3>
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-lg font-bold text-gray-900 dark:text-white">{product.price}</span>
                    {product.originalPrice && (
                      <span className="text-xs text-gray-500 line-through">{product.originalPrice}</span>
                    )}
                  </div>
                  <button 
                    onClick={() => onAddToCart && onAddToCart(product)}
                    className="w-8 h-8 flex items-center justify-center rounded-full bg-gradient-to-r from-[#3f37c9] to-[#f72585] text-white shadow-lg hover:shadow-primary/50 transition-all active:scale-90"
                  >
                    <ShoppingCart size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default EcommercePage;
