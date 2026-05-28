import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProduct, addToCart, addToFavorite, addReview, deleteReview, getReviews } from '../api';
import { useAuth } from '../context/AuthContext';
import './ProductDetail.css';

const BASE = 'http://51.21.248.6';

function Stars({ rating }) {
  return (
    <span className="stars">
      {Array.from({ length: 10 }, (_, i) => (
        <span key={i} style={{ color: i < Math.round(rating) ? 'var(--accent)' : 'var(--border)' }}>★</span>
      ))}
    </span>
  );
}

export default function ProductDetail() {
  const { id } = useParams();
  const { isAuth, user } = useAuth();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState(0);
  const [cartMsg, setCartMsg] = useState('');
  const [favMsg, setFavMsg] = useState('');
  const [quantity, setQuantity] = useState(1);

  // Review form
  const [stars, setStars] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewMsg, setReviewMsg] = useState('');

  useEffect(() => {
    Promise.all([getProduct(id), getReviews()])
      .then(([p, r]) => {
        setProduct(p);
        // Filter reviews for this product
        const arr = Array.isArray(r) ? r : (r?.results || []);
        setReviews(arr.filter(rv => rv.product === parseInt(id)));
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddCart = async () => {
    if (!isAuth) { setCartMsg('Войдите в аккаунт'); return; }
    try {
      await addToCart(product.id, quantity);
      setCartMsg('Добавлено в корзину!');
    } catch { setCartMsg('Ошибка добавления'); }
    setTimeout(() => setCartMsg(''), 3000);
  };

  const handleFavorite = async () => {
    if (!isAuth) { setFavMsg('Войдите в аккаунт'); return; }
    try {
      await addToFavorite(product.id);
      setFavMsg('Добавлено в избранное!');
    } catch { setFavMsg('Уже в избранном'); }
    setTimeout(() => setFavMsg(''), 3000);
  };

  const handleReview = async (e) => {
    e.preventDefault();
    if (!isAuth) { setReviewMsg('Войдите для отзыва'); return; }
    try {
      const newRv = await addReview({ product: parseInt(id), user: user?.id, stars, comment });
      setReviews(prev => [newRv, ...prev]);
      setComment('');
      setStars(5);
      setReviewMsg('Отзыв добавлен!');
    } catch { setReviewMsg('Ошибка'); }
    setTimeout(() => setReviewMsg(''), 3000);
  };

  const handleDeleteReview = async (rvId) => {
    try {
      await deleteReview(rvId);
      setReviews(prev => prev.filter(r => r.id !== rvId));
    } catch {}
  };

  if (loading) return <div className="loading">Загрузка...</div>;
  if (!product) return <div className="error-msg">Товар не найден</div>;

  const images = product.product_image || [];

  return (
    <div className="product-detail">
      <div className="pd-grid">
        {/* Images */}
        <div className="pd-images">
          <div className="pd-main-img">
            {images.length > 0 ? (
              <img src={`${BASE}${images[activeImg]?.product_image}`} alt={product.product_name} />
            ) : (
              <div className="img-placeholder" style={{ height: '100%', fontSize: 64 }}>📦</div>
            )}
          </div>
          {images.length > 1 && (
            <div className="pd-thumbs">
              {images.map((img, i) => (
                <button key={i} className={`pd-thumb ${i === activeImg ? 'active' : ''}`}
                  onClick={() => setActiveImg(i)}>
                  <img src={`${BASE}${img.product_image}`} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="pd-info">
          <div className="pd-badges">
            <span className={`badge ${product.product_type ? 'badge-accent' : 'badge-muted'}`}>
              {product.product_type ? 'Новый' : 'Б/У'}
            </span>
            <span className="badge badge-muted">#{product.article_number}</span>
          </div>

          <h1 className="pd-name">{product.product_name}</h1>

          <div className="pd-rating">
            <Stars rating={product.get_avg_rating} />
            <span className="pd-rating-text">
              {product.get_avg_rating?.toFixed(1)} ({product.get_count_people} отзывов)
            </span>
          </div>

          <div className="pd-price">{product.price?.toLocaleString()} сом</div>

          {product.description && (
            <p className="pd-description">{product.description}</p>
          )}

          <div className="pd-qty">
            <label>Количество</label>
            <div className="qty-control">
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>−</button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(q => q + 1)}>+</button>
            </div>
          </div>

          <div className="pd-actions">
            <button className="btn btn-primary" onClick={handleAddCart}>
              🛒 В корзину
            </button>
            <button className="btn btn-secondary" onClick={handleFavorite}>
              ♡ В избранное
            </button>
          </div>

          {cartMsg && <p className={cartMsg.includes('!') ? 'success-msg' : 'error-msg'}>{cartMsg}</p>}
          {favMsg && <p className={favMsg.includes('!') ? 'success-msg' : 'error-msg'}>{favMsg}</p>}

          <p className="pd-date">Добавлен: {product.created_date}</p>
        </div>
      </div>

      {/* Reviews */}
      <div className="pd-reviews">
        <h2 className="section-title" style={{ marginBottom: 20 }}>Отзывы</h2>

        {isAuth && (
          <form onSubmit={handleReview} className="review-form card">
            <h3>Оставить отзыв</h3>
            <div className="form-group">
              <label>Оценка (1-10)</label>
              <div className="stars-select">
                {Array.from({ length: 10 }, (_, i) => (
                  <button type="button" key={i+1}
                    className={`star-btn ${i + 1 <= stars ? 'active' : ''}`}
                    onClick={() => setStars(i + 1)}>★</button>
                ))}
              </div>
            </div>
            <div className="form-group">
              <label>Комментарий</label>
              <textarea rows={3} value={comment} onChange={e => setComment(e.target.value)}
                placeholder="Ваш отзыв..." />
            </div>
            {reviewMsg && <p className={reviewMsg.includes('!') ? 'success-msg' : 'error-msg'}>{reviewMsg}</p>}
            <button type="submit" className="btn btn-primary">Отправить</button>
          </form>
        )}

        {reviews.length === 0 ? (
          <p style={{ color: 'var(--muted)' }}>Отзывов пока нет</p>
        ) : (
          <div className="reviews-list">
            {reviews.map(rv => (
              <div key={rv.id} className="review-item card">
                <div className="review-header">
                  <Stars rating={rv.stars} />
                  <span className="review-stars-num">{rv.stars}/10</span>
                  <span className="review-date">{rv.created_date}</span>
                  {user?.id === rv.user && (
                    <button className="btn btn-danger btn-sm" onClick={() => handleDeleteReview(rv.id)}>
                      Удалить
                    </button>
                  )}
                </div>
                {rv.comment && <p className="review-comment">{rv.comment}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
