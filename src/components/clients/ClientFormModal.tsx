import { useState } from 'react';
import type { Client } from '../../types';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { TextField } from '../ui/TextField';

interface ClientFormModalProps {
  client?: Client;
  existingEmails: string[];
  onClose: () => void;
  onSave: (client: Omit<Client, 'id' | 'avatar'>) => Promise<unknown> | void;
}

interface ClientFormState {
  name: string;
  email: string;
  phone: string;
  company: string;
}

const emptyClient: ClientFormState = { name: '', email: '', phone: '', company: '' };

export function ClientFormModal({ client, existingEmails, onClose, onSave }: ClientFormModalProps) {
  const [form, setForm] = useState<ClientFormState>(
    client
      ? { name: client.name, email: client.email, phone: client.phone, company: client.company ?? '' }
      : emptyClient,
  );
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const update = (key: keyof ClientFormState, value: string) =>
    setForm((current) => ({ ...current, [key]: value }));

  const submit = async () => {
    const name = form.name.trim();
    const email = form.email.trim().toLowerCase();
    const phone = form.phone.trim();
    const company = form.company.trim();

    if (!name || !email || !phone) {
      setError('Completa nombre, correo y teléfono.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Ingresa un correo válido.');
      return;
    }
    if (existingEmails.includes(email) && email !== client?.email.toLowerCase()) {
      setError('Ya existe un cliente con ese correo.');
      return;
    }

    try {
      setSaving(true);
      setError('');
      await onSave({ name, email, phone, company: company || undefined });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo guardar el cliente.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      isOpen
      title={client ? 'Editar cliente' : 'Nuevo cliente'}
      description={client ? 'Actualiza los datos de contacto del cliente.' : 'Registra los datos de contacto del cliente.'}
      onClose={onClose}
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>Cancelar</Button>
          <Button onClick={() => void submit()} disabled={saving}>{saving ? 'Guardando...' : 'Guardar cliente'}</Button>
        </>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField label="Nombre completo" name="name" value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Ej. Ana Pérez" className="sm:col-span-2" />
        <TextField label="Correo electrónico" name="email" type="email" value={form.email} onChange={(e) => update('email', e.target.value)} placeholder="ana@correo.com" />
        <TextField label="Teléfono" name="phone" value={form.phone} onChange={(e) => update('phone', e.target.value)} placeholder="777 000 00" />
        <TextField label="Empresa (opcional)" name="company" value={form.company} onChange={(e) => update('company', e.target.value)} placeholder="Nombre de la empresa" className="sm:col-span-2" />
      </div>
      {error && <p className="mt-5 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}
    </Modal>
  );
}
