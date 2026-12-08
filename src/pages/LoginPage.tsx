import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { coworkApi } from '../api/coworkApi';
import { setAuthToken } from '../api/http';
import { setSession } from '../utils/session';
import { AuthLayout } from '../components/auth/AuthLayout';
import { TurnstileWidget } from '../components/auth/TurnstileWidget';
import { Button } from '../components/ui';

export function LoginPage() {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [captchaToken, setCaptchaToken] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get('email') || '');
    const password = String(formData.get('password') || '');

    if (!email || !password) return setError('Completa tu correo y contraseña para continuar.');
    if (!captchaToken) return setError('Completa el CAPTCHA para continuar.');

    try {
      setLoading(true);
      setError('');
      const result = await coworkApi.login(email, password, captchaToken);
      setAuthToken(result.accessToken);
      setSession({
        id: result.user.id,
        email: result.user.email,
        name: result.user.name,
        role: result.user.role,
      });
      navigate('/admin');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo iniciar sesión.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Acceso al panel" subtitle="Ingresa con tu cuenta.">
      <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
        <label className="block text-sm font-bold">
          Correo electrónico
          <input required name="email" type="email" placeholder="usuario@coworksopocachi.com" className="mt-2 w-full rounded-xl border border-ink/15 bg-sand px-4 py-3 font-normal outline-none focus:border-forest" />
        </label>
        <label className="block text-sm font-bold">
          Contraseña
          <input required name="password" type="password" placeholder="••••••••" className="mt-2 w-full rounded-xl border border-ink/15 bg-sand px-4 py-3 font-normal outline-none focus:border-forest" />
        </label>

        <TurnstileWidget onToken={setCaptchaToken} />

        {error && <p className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}
        <Button type="submit" size="lg" fullWidth disabled={loading}>{loading ? 'Ingresando...' : 'Ingresar al panel'}</Button>
      </form>

      <div className="mt-6 flex flex-col gap-2 text-center text-sm text-ink/60">
        <Link to="/olvide-contrasena" className="font-bold text-forest">Olvidé mi contraseña</Link>
      </div>
    </AuthLayout>
  );
}
