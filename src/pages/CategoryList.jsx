import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getCategories } from '../api';

const BASE = 'http://51.21.248.6';

export default function CategoryList() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCategories().then(setCategories).catch(console.error).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">Загрузка...</div>;

  return (
    <div>
      <h1 className="page-title">Все <span>категории</span></h1>
      <div className="grid-3">
        {categories.map(cat => (
          <Link key={cat.id} to={`/categories/${cat.id}`}
            style={{ textDecoration: 'none', color: 'inherit' }}>
            <div className="card" style={{ overflow: 'hidden', cursor: 'pointer' }}>
              {cat.category_image && (
                <img src={`${BASE}${cat.category_image}`} alt={cat.category_name}
                  style={{ width: '100%', height: 160, objectFit: 'cover' }} />
              )}
              <div style={{ padding: '14px 16px' }}>
                <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22,
                  letterSpacing: '0.05em' }}>{cat.category_name}</h3>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
