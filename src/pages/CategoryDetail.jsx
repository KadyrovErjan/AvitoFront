import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getCategory, getSubCategory } from '../api';
import ProductCard from '../components/ProductCard';

const BASE = 'http://51.21.248.6';

export default function CategoryDetail() {
  const { id } = useParams();
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSub, setSelectedSub] = useState(null);
  const [subDetail, setSubDetail] = useState(null);

  useEffect(() => {
    getCategory(id)
      .then(setCategory)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  const loadSubCategory = (subId) => {
    setSelectedSub(subId);
    getSubCategory(subId).then(setSubDetail).catch(console.error);
  };

  if (loading) return <div className="loading">Загрузка...</div>;
  if (!category) return <div className="error-msg">Категория не найдена</div>;

  return (
    <div>
      <Link to="/categories" className="btn btn-ghost" style={{ marginBottom: 24, display: 'inline-flex' }}>
        ← Категории
      </Link>

      <h1 className="page-title">{category.category_name}</h1>

      {/* Subcategories */}
      {category.category_subcategory?.length > 0 && (
        <div style={{ marginBottom: 32 }}>
          <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22,
            marginBottom: 12, letterSpacing: '0.05em', color: 'var(--muted)' }}>
            Подкатегории
          </h2>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {category.category_subcategory.map(sub => (
              <button key={sub.id}
                onClick={() => selectedSub === sub.id ? (setSelectedSub(null), setSubDetail(null)) : loadSubCategory(sub.id)}
                className={`btn ${selectedSub === sub.id ? 'btn-primary' : 'btn-secondary'}`}>
                {sub.subcategory_name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Sub products */}
      {subDetail && (
        <div>
          <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28,
            marginBottom: 16, letterSpacing: '0.03em' }}>
            {subDetail.subcategory_name}
          </h2>
          {subDetail.subcategory_product?.length === 0 ? (
            <p style={{ color: 'var(--muted)' }}>Товаров нет</p>
          ) : (
            <div className="grid-4">
              {subDetail.subcategory_product?.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      )}

      {!selectedSub && (
        <p style={{ color: 'var(--muted)', marginTop: 24 }}>
          Выбери подкатегорию чтобы увидеть товары
        </p>
      )}
    </div>
  );
}
