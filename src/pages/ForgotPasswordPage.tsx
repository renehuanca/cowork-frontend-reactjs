import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { coworkApi } from '../api/coworkApi';
import { AuthLayout } from '../components/auth/AuthLayout';
import { TurnstileWidget } from '../components/auth/TurnstileWidget';
import { Button } from '../components/ui';

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [captchaToken, setCaptchaToken] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');
    if (!captchaToken) return setError('Completa el CAPTCHA.');
    try {
      setLoading(true);
      const res = await coworkApi.forgotPassword(email, captchaToken);
      setMessage(res.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo enviar el correo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Recuperar contraseña" subtitle="Te enviaremos un enlace de recuperación a tu correo.">
      <form className="mt-8 space-y-5" onSubmit={submit}>
        <label className="block text-sm font-bold">Correo electrónico
          <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2 w-full rounded-xl border border-ink/15 bg-sand px-4 py-3 font-normal outline-none focus:border-forest" />
        </label>
        <TurnstileWidget onToken={setCaptchaToken} />
        {error && <p className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}
        {message && <p className="rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{message}</p>}
        <Button type="submit" size="lg" fullWidth disabled={loading}>{loading ? 'Enviando...' : 'Enviar enlace'}</Button>
      </form>
      <p className="mt-7 text-center text-sm text-ink/60"><Link to="/login" className="font-bold text-forest">Volver al login</Link></p>
    </AuthLayout>
  );
}
