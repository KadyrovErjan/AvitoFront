import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts, getCategories } from '../api';
import ProductCard from '../components/ProductCard';
import './Home.css';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const BASE = 'http://51.21.248.6';

  useEffect(() => {
    Promise.all([getProducts(), getCategories()])
      .then(([p, c]) => {
        setProducts(p?.results || p || []);
        setCategories(c || []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">Загрузка...</div>;

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-text">
          <p className="hero-label">Маркетплейс Кыргызстана</p>
          <h1 className="hero-title">
            Найди всё<br />что нужно<span className="accent-dot">.</span>
          </h1>
          <p className="hero-sub">Тысячи товаров — новых и б/у</p>
          <div className="hero-actions">
            <Link to="/products" className="btn btn-primary">Смотреть товары</Link>
            <Link to="/categories" className="btn btn-secondary">Категории</Link>
          </div>
        </div>
        <div className="hero-deco">
          <div className="deco-ring"></div>
          <div className="deco-circle"></div>
        </div>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="section">
          <div className="section-header">
            <h2 className="section-title">Категории</h2>
            <Link to="/categories" className="btn btn-ghost">Все →</Link>
          </div>
          <div className="category-scroll">
            {categories.map(cat => (
              <Link to={`/categories/${cat.id}`} key={cat.id} className="cat-chip card">
                {cat.category_image && (
                  <img src={`${BASE}${cat.category_image}`} alt={cat.category_name} />
                )}
                <span>{cat.category_name}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Latest products */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">Последние товары</h2>
          <Link to="/products" className="btn btn-ghost">Все →</Link>
        </div>
        <div className="grid-4">
          {products.slice(0, 8).map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
