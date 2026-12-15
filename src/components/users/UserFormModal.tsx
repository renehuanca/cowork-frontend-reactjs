import { useState } from 'react';
import type { User, UserRole } from '../../types';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { PasswordStrengthBar } from '../ui/PasswordStrengthBar';
import { TextField } from '../ui/TextField';
import { getPasswordStrength } from '../../utils/passwordStrength';

export interface UserFormData {
  name: string;
  email: string;
  role: UserRole;
  password: string;
}

interface UserFormModalProps {
  user?: User;
  lockRole?: boolean;
  onClose: () => void;
  onSave: (data: UserFormData) => Promise<unknown> | void;
}

export function UserFormModal({ user, lockRole, onClose, onSave }: UserFormModalProps) {
  const [form, setForm] = useState<UserFormData>({
    name: user?.name ?? '',
    email: user?.email ?? '',
    role: user?.role ?? 'RECEPTIONIST',
    password: '',
  });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const update = <K extends keyof UserFormData>(key: K, value: UserFormData[K]) =>
    setForm((current) => ({ ...current, [key]: value }));

  const submit = async () => {
    const name = form.name.trim();
    const email = form.email.trim().toLowerCase();
    const password = form.password;

    if (!name || !email) {
      setError('Completa nombre y correo.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Ingresa un correo válido.');
      return;
    }
    if (!user && password.length < 8) {
      setError('La contraseña debe tener al menos 8 caracteres.');
      return;
    }
    if (user && password && password.length < 8) {
      setError('La nueva contraseña debe tener al menos 8 caracteres.');
      return;
    }
    if ((!user || password) && getPasswordStrength(password) === 'debil') {
      setError(
        user
          ? 'La nueva contraseña es débil. Usa al menos 8 caracteres, letras y números.'
          : 'La contraseña es débil. Usa al menos 8 caracteres, letras y números.',
      );
      return;
    }

    try {
      setSaving(true);
      setError('');
      await onSave({ name, email, role: form.role, password });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo guardar el usuario.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      isOpen
      title={user ? 'Editar usuario' : 'Nuevo usuario'}
      description={
        user
          ? 'Actualiza los datos de la cuenta.'
          : 'Crea una cuenta para el panel de administración.'
      }
      onClose={onClose}
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>Cancelar</Button>
          <Button onClick={() => void submit()} disabled={saving}>
            {saving ? 'Guardando...' : 'Guardar usuario'}
          </Button>
        </>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          label="Nombre completo"
          name="name"
          value={form.name}
          onChange={(e) => update('name', e.target.value)}
          placeholder="Ej. Ana Pérez"
          className="sm:col-span-2"
        />
        <TextField
          label="Correo electrónico"
          name="email"
          type="email"
          value={form.email}
          onChange={(e) => update('email', e.target.value)}
          placeholder="ana@coworksopocachi.com"
          className="sm:col-span-2"
        />
        <label className="text-sm font-bold sm:col-span-2">
          Rol
          <select
            value={form.role}
            onChange={(e) => update('role', e.target.value as UserRole)}
            disabled={lockRole}
            className="mt-2 w-full rounded-xl border border-ink/15 bg-sand px-4 py-3 font-normal outline-none disabled:opacity-60"
          >
            <option value="RECEPTIONIST">Recepcionista</option>
            <option value="ADMIN">Administrador</option>
          </select>
          <small className="mt-1 block font-normal text-ink/50">
            {lockRole
              ? 'No puedes cambiar tu propio rol.'
              : 'El administrador puede gestionar usuarios y ver los accesos.'}
          </small>
        </label>
        <TextField
          label={user ? 'Nueva contraseña (opcional)' : 'Contraseña'}
          name="password"
          type="password"
          value={form.password}
          onChange={(e) => update('password', e.target.value)}
          placeholder={user ? 'Dejar vacío para no cambiar' : 'Mínimo 8 caracteres'}
          className="sm:col-span-2"
        />
        <PasswordStrengthBar password={form.password} className="sm:col-span-2" />
      </div>
      {error && <p className="mt-5 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}
    </Modal>
  );
}
