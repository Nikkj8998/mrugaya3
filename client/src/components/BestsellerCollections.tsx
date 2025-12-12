import React, { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { Star } from 'lucide-react';
import ProductModal from './ProductModal';
import './BestsellerCollections.css';

const BestsellerCollections = () => {
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [, setLocation] = useLocation();

  const collections = [
    {
      id: 1,
      name: 'Diamond Mangalsutra',
      subtitle: 'Traditional elegance meets sparkle',
      price: '₹1',
      originalPrice: '₹55000',
      image: '/m2.png',
      rating: 4.8,
      reviews: 124,
      category: 'Traditional',
      badge: 'Popular',
      description: 'Exquisite traditional Mangalsutra crafted with finest gold and precious diamonds.'
    },
    {
      id: 2,
      name: 'Gold Bangles',
      subtitle: 'Pure gold craftsmanship',
      price: '₹1',
      originalPrice: '₹38000',
      image: '/b1.webp',
      rating: 4.9,
      reviews: 89,
      category: 'Premium',
      badge: 'Trending',
      description: 'Traditional gold bangles with heritage motifs, a symbol of prosperity.'
    },
    {
      id: 3,
      name: 'Gold Earrings',
      subtitle: 'Exquisite for every occasion',
      price: '₹1',
      originalPrice: '₹95000',
      image: '/e1.jfif',
      rating: 4.7,
      reviews: 67,
      category: 'Bridal',
      description: 'Royal earrings inspired by Maharashtrian queens, featuring intricate designs.'
    },
    {
      id: 4,
      name: 'Gold Chain',
      subtitle: 'Classic meets modern styling',
      price: '₹1',
      originalPrice: '₹22000',
      image: '/Thushi.jpeg',
      rating: 4.6,
      reviews: 156,
      category: 'Traditional',
      description: 'Classic Thushi chain featuring divine motifs and traditional craftsmanship.'
    },
    {
      id: 5,
      name: 'Gold Mangalsutra',
      subtitle: 'Sacred symbols in gold',
      price: '₹1',
      originalPrice: '₹32000',
      image: '/m1.png',
      rating: 4.8,
      reviews: 93,
      category: 'Bridal',
      badge: 'New',
      description: 'Sacred temple-inspired Mangalsutra with traditional craftsmanship.'
    },
    {
      id: 6,
      name: 'Traditional Nath',
      subtitle: 'Brilliant for special moments',
      price: '₹1',
      originalPrice: '₹42000',
      image: '/n3.jfif',
      rating: 4.7,
      reviews: 78,
      category: 'Heritage',
      description: 'Elegant Nath with precious Moti, perfect for bridal occasions.'
    }
  ];

  const handleItemClick = (product: any) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  return (
    <section className="py-16 bg-gradient-to-b from-amber-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 bg-red-100 text-red-800 rounded-full text-sm font-medium mb-4">
            <Star className="w-4 h-4 mr-2" />
            Bestseller Collections
          </div>
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-6">
            Most Loved
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-amber-600"> Creations</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our customers' favorite pieces, each crafted with meticulous attention to detail.
          </p>
        </div>

        <div className="collection-row">
          {collections.map((item, index) => (
            <div 
              key={item.id} 
              className="collection-item"
              onClick={() => handleItemClick(item)}
            >
              <div className="circle-container">
                <div className="circle">
                  <img src={item.image} alt={item.name} />
                </div>
                {[...Array(10)].map((_, i) => (
                  <div key={`sparkle-${i}`} className="sparkle" />
                ))}
                {[...Array(6)].map((_, i) => (
                  <span key={`star-${i}`} className="sparkle-star">✦</span>
                ))}
                {item.badge && <span className="badge">{item.badge}</span>}
              </div>
              <h3 className="item-title">{item.name}</h3>
              <p className="item-subtitle">{item.subtitle}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button 
            onClick={() => setLocation('/categories')}
            className="group relative bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-700 hover:to-amber-700 text-white font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl overflow-hidden"
            data-testid="button-view-all-collections"
          >
            <span className="relative z-10 flex items-center justify-center gap-3">
              <span>View All Collections</span>
              <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
          </button>
        </div>
      </div>

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedProduct(null);
          }}
        />
      )}
    </section>
  );
};

export default BestsellerCollections;
