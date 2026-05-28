import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getCart, updateCartItem, deleteCartItem } from '../api';
import { useAuth } from '../context/AuthContext';

const BASE = 'http://51.21.248.6';

export default function Cart() {
  const { isAuth } = useAuth();
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = () => {
    getCart().then(setCart).catch(e => setError('Ошибка загрузки корзины')).finally(() => setLoading(false));
  };

  useEffect(() => { if (isAuth) load(); else setLoading(false); }, [isAuth]);

  const handleQty = async (itemId, qty) => {
    if (qty < 1) return;
    try {
      await updateCartItem(itemId, qty);
      load();
    } catch {}
  };

  const handleDelete = async (itemId) => {
    try { await deleteCartItem(itemId); load(); } catch {}
  };

  if (!isAuth) return (
    <div className="empty-state">
      <h3>Нужен аккаунт</h3>
      <p style={{ marginBottom: 20 }}>Войдите чтобы увидеть корзину</p>
      <Link to="/login" className="btn btn-primary">Войти</Link>
    </div>
  );

  if (loading) return <div className="loading">Загрузка...</div>;
  if (error) return <div className="error-msg">{error}</div>;

  const items = cart?.item || [];

  return (
    <div>
      <h1 className="page-title">Моя <span>корзина</span></h1>

      {items.length === 0 ? (
        <div className="empty-state">
          <h3>Корзина пуста</h3>
          <p style={{ marginBottom: 20 }}>Добавь товары из каталога</p>
          <Link to="/products" className="btn btn-primary">Перейти к товарам</Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: 12 }}>
          {items.map(item => {
            const img = item.product?.product_image?.[0]?.product_image;
            return (
              <div key={item.id} className="card" style={{ padding: 16, display: 'flex', gap: 16, alignItems: 'center' }}>
                <div style={{ width: 80, height: 80, borderRadius: 8, overflow: 'hidden', background: 'var(--surface2)', flexShrink: 0 }}>
                  {img ? (
                    <img src={`${BASE}${img}`} alt={item.product.product_name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <div className="img-placeholder" style={{ height: '100%' }}>📦</div>
                  )}
                </div>

                <div style={{ flex: 1 }}>
                  <Link to={`/products/${item.product?.id}`}
                    style={{ textDecoration: 'none', color: 'var(--text)', fontWeight: 500 }}>
                    {item.product?.product_name}
                  </Link>
                  <p style={{ color: 'var(--accent)', fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: 20, marginTop: 4 }}>
                    {item.product?.price?.toLocaleString()} сом
                  </p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <button className="btn btn-secondary btn-sm"
                    onClick={() => handleQty(item.id, item.quantity - 1)}>−</button>
                  <span style={{ minWidth: 28, textAlign: 'center' }}>{item.quantity}</span>
                  <button className="btn btn-secondary btn-sm"
                    onClick={() => handleQty(item.id, item.quantity + 1)}>+</button>
                </div>

                <div style={{ textAlign: 'right', minWidth: 100 }}>
                  <p style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, color: 'var(--text)' }}>
                    {item.total_price?.toLocaleString()} сом
                  </p>
                  <button className="btn btn-danger btn-sm" style={{ marginTop: 6 }}
                    onClick={() => handleDelete(item.id)}>Удалить</button>
                </div>
              </div>
            );
          })}

          <div className="card" style={{ padding: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: 'var(--muted)' }}>Итого:</span>
            <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 32, color: 'var(--accent)' }}>
              {cart?.total_price?.toLocaleString()} сом
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
