import { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import './Shop.css';

const Shop = () => {
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('popular');
  
  const getFilteredAndSortedProducts = () => {
    let result = [...products];

    // Filter
    if (filter !== 'all') {
      result = result.filter(p => p.shopCategory === filter);
    }

    // Sort
    if (sort === 'price-low') {
      result.sort((a, b) => a.basePrice - b.basePrice);
    } else if (sort === 'price-high') {
      result.sort((a, b) => b.basePrice - a.basePrice);
    }
    // "popular" retains original order (which is fine for mock data)

    return result;
  };

  const filteredProducts = getFilteredAndSortedProducts();

  return (
    <div className="shop-page">
      <div className="shop-header">
        <div className="container">
          <h1 className="shop-title">Shop Our Premium Atta</h1>
          <p className="shop-subtitle">Find the perfect blend for your health goals and lifestyle</p>
        </div>
      </div>
      
      <div className="container shop-container">
        <div className="shop-sidebar">
          <h3>Categories</h3>
          <ul className="category-list">
            <li className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>All Products</li>
            <li className={filter === 'wellness' ? 'active' : ''} onClick={() => setFilter('wellness')}>Health & Wellness</li>
            <li className={filter === 'everyday' ? 'active' : ''} onClick={() => setFilter('everyday')}>Everyday Nutrition</li>
            <li className={filter === 'specialty' ? 'active' : ''} onClick={() => setFilter('specialty')}>Specialty Blends</li>
          </ul>
        </div>
        
        <div className="shop-main">
          <div className="shop-controls">
            <span>Showing {filteredProducts.length} results</span>
            <select className="sort-select" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="popular">Sort by Popularity</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
          
          <div className="product-grid">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;
