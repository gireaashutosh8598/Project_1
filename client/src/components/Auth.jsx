import React, { useState } from 'react';
import { api } from '../api';

function Field({ label, name, type = 'text', ...inputProps }) { return <label>{label}<input required name={name} type={type} {...inputProps} /></label>; }

export default function Auth({ onAuth }) {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const isLogin = mode === 'login';
  const updateField = (event) => setForm({ ...form, [event.target.name]: event.target.value });
  const handleSubmit = async (event) => {
    event.preventDefault();
    try { setError(''); const endpoint = isLogin ? '/auth/login' : '/auth/register'; onAuth(await api(endpoint, { method: 'POST', body: JSON.stringify(form) })); }
    catch (requestError) { setError(requestError.message); }
  };
  return <main className="auth"><section><p className="eyebrow">CAREER COMPANION</p><h1>Keep your next opportunity in sight.</h1><p>One quiet, focused place for every application, conversation, and follow-up.</p></section><form className="panel" onSubmit={handleSubmit}><h2>{isLogin ? 'Welcome back' : 'Create your account'}</h2>{!isLogin && <Field label="Name" name="name" value={form.name} onChange={updateField} />}<Field label="Email" name="email" type="email" value={form.email} onChange={updateField} /><Field label="Password" name="password" type="password" minLength="6" value={form.password} onChange={updateField} />{error && <p className="error">{error}</p>}<button>{isLogin ? 'Sign in' : 'Get started'}</button><p className="switch">{isLogin ? 'New here?' : 'Already have an account?'} <a onClick={() => setMode(isLogin ? 'register' : 'login')}>{isLogin ? 'Create an account' : 'Sign in'}</a></p></form></main>;
}
