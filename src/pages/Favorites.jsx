import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getFavorites, removeFromFavorite } from '../api';
import { useAuth } from '../context/AuthContext';
import ProductCard from '../components/ProductCard';

export default function Favorites() {
  const { isAuth } = useAuth();
  const [favorites, setFavorites] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = () => {
    getFavorites().then(setFavorites).catch(console.error).finally(() => setLoading(false));
  };

  useEffect(() => { if (isAuth) load(); else setLoading(false); }, [isAuth]);

  const handleRemove = async (itemId) => {
    try { await removeFromFavorite(itemId); load(); } catch {}
  };

  if (!isAuth) return (
    <div className="empty-state">
      <h3>Нужен аккаунт</h3>
      <p style={{ marginBottom: 20 }}>Войдите чтобы увидеть избранное</p>
      <Link to="/login" className="btn btn-primary">Войти</Link>
    </div>
  );

  if (loading) return <div className="loading">Загрузка...</div>;

  const items = favorites?.favorite_item || [];

  return (
    <div>
      <h1 className="page-title">Моё <span>избранное</span></h1>
      {items.length === 0 ? (
        <div className="empty-state">
          <h3>Избранное пусто</h3>
          <p style={{ marginBottom: 20 }}>Добавляй товары нажав ♡</p>
          <Link to="/products" className="btn btn-primary">К товарам</Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px,1fr))', gap: 16 }}>
          {items.map(item => (
            <div key={item.id} style={{ position: 'relative' }}>
              <ProductCard product={item.product} />
              <button
                onClick={() => handleRemove(item.id)}
                className="btn btn-danger"
                style={{ position: 'absolute', top: 8, right: 8, padding: '4px 8px', fontSize: 12 }}>
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
