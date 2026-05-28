import React, { useEffect, useState, useCallback } from 'react';
import { getProducts } from '../api';
import ProductCard from '../components/ProductCard';
import './ProductList.css';

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [ordering, setOrdering] = useState('');
  const [productType, setProductType] = useState('');
  const [priceMin, setPriceMin] = useState('');
  const [priceMax, setPriceMax] = useState('');
  const [page, setPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [next, setNext] = useState(null);
  const [prev, setPrev] = useState(null);

  const load = useCallback(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (ordering) params.set('ordering', ordering);
    if (productType !== '') params.set('product_type', productType);
    if (priceMin) params.set('price__gt', priceMin);
    if (priceMax) params.set('price__lt', priceMax);
    params.set('page', page);

    getProducts(`?${params.toString()}`)
      .then(data => {
        if (data?.results) {
          setProducts(data.results);
          setTotalCount(data.count);
          setNext(data.next);
          setPrev(data.previous);
        } else {
          setProducts(data || []);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [search, ordering, productType, priceMin, priceMax, page]);

  useEffect(() => { load(); }, [load]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    load();
  };

  return (
    <div className="product-list-page">
      <h1 className="page-title">Все <span>товары</span></h1>

      {/* Filters */}
      <div className="filters-bar">
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="Поиск товаров..."
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1); }}
            className="search-input"
          />
          <button type="submit" className="btn btn-primary">Найти</button>
        </form>

        <div className="filters-row">
          <select value={ordering} onChange={e => { setOrdering(e.target.value); setPage(1); }}
            className="filter-select">
            <option value="">Сортировка</option>
            <option value="price">Цена ↑</option>
            <option value="-price">Цена ↓</option>
          </select>

          <select value={productType} onChange={e => { setProductType(e.target.value); setPage(1); }}
            className="filter-select">
            <option value="">Тип</option>
            <option value="true">Новый</option>
            <option value="false">Б/У</option>
          </select>

          <input
            type="number" placeholder="Цена от"
            value={priceMin}
            onChange={e => { setPriceMin(e.target.value); setPage(1); }}
            className="filter-input"
          />
          <input
            type="number" placeholder="Цена до"
            value={priceMax}
            onChange={e => { setPriceMax(e.target.value); setPage(1); }}
            className="filter-input"
          />
        </div>
      </div>

      {loading ? (
        <div className="loading">Загрузка...</div>
      ) : products.length === 0 ? (
        <div className="empty-state">
          <h3>Ничего не найдено</h3>
          <p>Попробуй другие фильтры</p>
        </div>
      ) : (
        <>
          <p className="results-count">{totalCount > 0 ? `${totalCount} товаров` : `${products.length} товаров`}</p>
          <div className="grid-4">
            {products.map(p => <ProductCard key={p.id} product={p} />)}
          </div>

          {/* Pagination */}
          {(prev || next) && (
            <div className="pagination">
              <button className="btn btn-secondary" disabled={!prev} onClick={() => setPage(p => p - 1)}>
                ← Назад
              </button>
              <span className="page-num">Стр. {page}</span>
              <button className="btn btn-secondary" disabled={!next} onClick={() => setPage(p => p + 1)}>
                Вперёд →
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
