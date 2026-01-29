import React from 'react';
import { ArrowRight, Clock, Package, Map } from 'lucide-react';

const Hero = ({ openLocationPopup }) => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden transition-colors duration-300">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[20%] w-[500px] h-[500px] bg-primary/10 dark:bg-primary/20 rounded-full blur-[120px] mix-blend-multiply dark:mix-blend-screen transition-all"></div>
        <div className="absolute bottom-[10%] right-[10%] w-[400px] h-[400px] bg-secondary/5 dark:bg-secondary/10 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-screen transition-all"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 dark:opacity-20 transition-opacity"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 backdrop-blur-sm mb-8 animate-fade-in-up">
          <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
          <span className="text-sm font-medium text-gray-600 dark:text-gray-300">Lightning Fast Delivery Across Your City</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight text-gray-900 dark:text-white">
          Everything You Need, <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-500 dark:via-purple-400 to-secondary">
            Delivered Fast
          </span>
        </h1>

        {/* Subheading */}
        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-10">
          Shop from your favorite local stores and get groceries, food, and essentials delivered to your doorstep in minutes.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <button 
            onClick={openLocationPopup}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-semibold shadow-lg shadow-primary/25 hover:shadow-secondary/25 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
          >
            Select Location <ArrowRight className="w-4 h-4" />
          </button>
          <button 
            onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
            className="w-full sm:w-auto px-8 py-4 rounded-full border border-gray-300 dark:border-white/20 hover:border-primary/40 hover:bg-gray-50 dark:hover:bg-white/5 text-gray-700 dark:text-white font-medium transition-all duration-300"
          >
            Explore Services
          </button>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {[
            { icon: Clock, label: "30 Min Delivery", desc: "Average time" },
            { icon: Package, label: "50K+ Products", desc: "From local stores" },
            { icon: Map, label: "100+ Locations", desc: "City-wide coverage" }
          ].map((stat, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/5 hover:border-primary/30 shadow-sm dark:shadow-none transition-all duration-300 group">
              <stat.icon className="w-8 h-8 text-secondary mb-4 mx-auto group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">{stat.label}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">{stat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
