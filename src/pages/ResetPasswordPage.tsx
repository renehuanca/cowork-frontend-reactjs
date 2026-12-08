import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { coworkApi } from '../api/coworkApi';
import { AuthLayout } from '../components/auth/AuthLayout';
import { TurnstileWidget } from '../components/auth/TurnstileWidget';
import { Button } from '../components/ui';
import { getPasswordStrength, strengthColor, strengthLabel } from '../utils/passwordStrength';

export function ResetPasswordPage() {
  const [params] = useSearchParams();
  const [token, setToken] = useState(params.get('token') ?? '');
  const [password, setPassword] = useState('');
  const [captchaToken, setCaptchaToken] = useState('');
  const [error, setError] = useState('');
  const [ok, setOk] = useState('');
  const [loading, setLoading] = useState(false);
  const strength = useMemo(() => getPasswordStrength(password), [password]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setOk('');
    if (!captchaToken) return setError('Completa el CAPTCHA.');
    if (strength === 'debil') return setError('La contraseña es débil.');
    try {
      setLoading(true);
      const res = await coworkApi.resetPassword(token, password, captchaToken);
      setOk(res.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo restablecer la contraseña.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Restablecer contraseña" subtitle="Ingresa tu token y una nueva contraseña segura.">
      <form className="mt-8 space-y-5" onSubmit={submit}>
        <label className="block text-sm font-bold">Token
          <input required value={token} onChange={(e) => setToken(e.target.value)} className="mt-2 w-full rounded-xl border border-ink/15 bg-sand px-4 py-3 font-normal outline-none focus:border-forest" />
        </label>
        <label className="block text-sm font-bold">Nueva contraseña
          <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-2 w-full rounded-xl border border-ink/15 bg-sand px-4 py-3 font-normal outline-none focus:border-forest" />
        </label>
        <div>
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="text-ink/60">Fuerza de contraseña</span>
            <span className="font-bold">{strengthLabel[strength]}</span>
          </div>
          <div className="h-2 rounded-full bg-ink/10">
            <div className={`h-2 rounded-full ${strengthColor[strength]}`} style={{ width: strength === 'debil' ? '33%' : strength === 'intermedia' ? '66%' : '100%' }} />
          </div>
        </div>
        <TurnstileWidget onToken={setCaptchaToken} />
        {error && <p className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}
        {ok && <p className="rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{ok}</p>}
        <Button type="submit" size="lg" fullWidth disabled={loading}>{loading ? 'Guardando...' : 'Actualizar contraseña'}</Button>
      </form>
      <p className="mt-7 text-center text-sm text-ink/60"><Link to="/login" className="font-bold text-forest">Volver al login</Link></p>
    </AuthLayout>
  );
}
