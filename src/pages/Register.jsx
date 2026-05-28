import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../api';
import './Auth.css';

export default function Register() {
  const [form, setForm] = useState({ email: '', username: '', password: '', phone_number: '+996', age: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const set = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    setLoading(true);
    try {
      await register(form);
      setSuccess('Аккаунт создан! Войдите.');
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      const msg = err?.email?.[0] || err?.username?.[0] || err?.password?.[0] || 'Ошибка регистрации';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card card">
        <div className="auth-header">
          <h1 className="auth-title">Регистрация</h1>
          <p className="auth-sub">Создай аккаунт</p>
        </div>

        <form onSubmit={handleSubmit}>
          {error && <div className="error-msg">{error}</div>}
          {success && <div className="success-msg">{success}</div>}

          <div className="form-group">
            <label>Email</label>
            <input type="email" value={form.email} onChange={set('email')} placeholder="your@email.com" required />
          </div>
          <div className="form-group">
            <label>Имя пользователя</label>
            <input type="text" value={form.username} onChange={set('username')} placeholder="username" required />
          </div>
          <div className="form-group">
            <label>Пароль</label>
            <input type="password" value={form.password} onChange={set('password')} placeholder="••••••••" required />
          </div>
          <div className="form-group">
            <label>Телефон</label>
            <input type="text" value={form.phone_number} onChange={set('phone_number')} placeholder="+996XXXXXXXXX" />
          </div>
          <div className="form-group">
            <label>Возраст (18-70)</label>
            <input type="number" value={form.age} onChange={set('age')} placeholder="25" min="18" max="70" />
          </div>

          <button type="submit" className="btn btn-primary auth-submit" disabled={loading}>
            {loading ? 'Регистрация...' : 'Создать аккаунт'}
          </button>
        </form>

        <p className="auth-switch">
          Уже есть аккаунт? <Link to="/login">Войти</Link>
        </p>
      </div>
    </div>
  );
}
