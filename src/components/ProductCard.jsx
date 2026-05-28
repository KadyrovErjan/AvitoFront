import React from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';

const BASE = 'http://51.21.248.6';

export default function ProductCard({ product }) {
  const img = product.product_image?.[0]?.product_image;

  return (
    <Link to={`/products/${product.id}`} className="product-card card">
      <div className="product-card-img">
        {img ? (
          <img src={`${BASE}${img}`} alt={product.product_name} />
        ) : (
          <div className="img-placeholder" style={{ height: '100%' }}>📦</div>
        )}
        <span className={`product-type-badge badge ${product.product_type ? 'badge-accent' : 'badge-muted'}`}>
          {product.product_type ? 'Новый' : 'Б/У'}
        </span>
      </div>
      <div className="product-card-body">
        <p className="product-card-name">{product.product_name}</p>
        <p className="product-card-price">{product.price?.toLocaleString()} сом</p>
      </div>
    </Link>
  );
}
