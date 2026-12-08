import { useState } from 'react';
import { coworkApi } from '../../api/coworkApi';
import { SPACE_TYPES } from '../../types';
import type { Space } from '../../types';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { TextField } from '../ui/TextField';

interface SpaceFormModalProps {
  space?: Space;
  onClose: () => void;
  onSave: (space: Omit<Space, 'id'>) => Promise<unknown> | void;
}

const emptySpace: Space = {
  id: '', name: '', type: SPACE_TYPES[0], description: '', capacity: 1, price: 0, priceUnit: 'día', image: '', features: [], available: true,
};

export function SpaceFormModal({ space, onClose, onSave }: SpaceFormModalProps) {
  const [form, setForm] = useState<Space>({ ...emptySpace, ...space });
  const [features, setFeatures] = useState((space?.features ?? []).join(', '));
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  // Mantiene visible el tipo antiguo si el espacio se creó antes del cambio de categorías.
  const typeOptions = SPACE_TYPES.includes(form.type) ? SPACE_TYPES : [form.type, ...SPACE_TYPES];

  const update = <K extends keyof Space>(key: K, value: Space[K]) =>
    setForm((current) => ({ ...current, [key]: value }));

  const uploadImage = async (file: File) => {
    try {
      setUploading(true);
      setError('');
      const { url } = await coworkApi.uploadSpaceImage(file);
      update('image', url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo subir la imagen.');
    } finally {
      setUploading(false);
    }
  };

  const submit = async () => {
    const name = form.name.trim();
    const description = form.description.trim();
    const priceUnit = form.priceUnit.trim();
    if (!name || !description || !priceUnit) return setError('Completa nombre, descripción y unidad de precio.');
    if (!form.image) return setError('Sube una imagen para el espacio.');
    if (form.capacity < 1) return setError('La capacidad debe ser al menos 1.');
    if (form.price < 0) return setError('El precio no puede ser negativo.');

    try {
      setSaving(true);
      setError('');
      await onSave({
        name,
        type: form.type,
        description,
        capacity: form.capacity,
        price: form.price,
        priceUnit,
        image: form.image,
        features: features.split(',').map((item) => item.trim()).filter(Boolean),
        available: form.available,
      });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo guardar el espacio.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal isOpen title={space ? 'Editar espacio' : 'Nuevo espacio'} description={space ? 'Actualiza la información del espacio.' : 'Completa la información del espacio.'} onClose={onClose}
      footer={<><Button variant="secondary" onClick={onClose}>Cancelar</Button><Button onClick={() => void submit()} disabled={saving || uploading}>{saving ? 'Guardando...' : 'Guardar espacio'}</Button></>}>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField label="Nombre" name="name" value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Ej. Sala Aymara" className="sm:col-span-2" />
        <label className="text-sm font-bold sm:col-span-2">Tipo
          <select value={form.type} onChange={(e) => update('type', e.target.value as Space['type'])} className="mt-2 w-full rounded-xl border border-ink/15 bg-sand px-4 py-3 font-normal outline-none">
            {typeOptions.map((type) => <option key={type}>{type}</option>)}
          </select>
        </label>
        <label className="text-sm font-bold sm:col-span-2">Descripción
          <textarea rows={3} value={form.description} onChange={(e) => update('description', e.target.value)} placeholder="Describe el espacio y qué incluye" className="mt-2 w-full rounded-xl border border-ink/15 bg-sand px-4 py-3 font-normal outline-none" />
        </label>
        <TextField label="Capacidad" name="capacity" type="number" min="1" value={form.capacity} onChange={(e) => update('capacity', Number(e.target.value))} />
        <TextField label="Precio (Bs)" name="price" type="number" min="0" value={form.price} onChange={(e) => update('price', Number(e.target.value))} />
        <TextField label="Unidad de precio" name="priceUnit" value={form.priceUnit} onChange={(e) => update('priceUnit', e.target.value)} placeholder="día, mes u hora" className="sm:col-span-2" />
        <label className="text-sm font-bold sm:col-span-2">Imagen
          <input
            type="file"
            accept="image/*"
            disabled={uploading}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) void uploadImage(file);
            }}
            className="mt-2 w-full rounded-xl border border-ink/15 bg-sand px-4 py-3 font-normal outline-none file:mr-3 file:rounded-full file:border-0 file:bg-forest file:px-4 file:py-2 file:text-sm file:font-bold file:text-white"
          />
          {uploading && <span className="mt-2 block text-xs font-normal text-ink/60">Subiendo imagen...</span>}
          {form.image && !uploading && (
            <img src={form.image} alt="Vista previa" className="mt-3 h-32 w-full rounded-xl object-cover" />
          )}
        </label>
        <TextField label="Características (separadas por coma)" name="features" value={features} onChange={(e) => setFeatures(e.target.value)} placeholder="WiFi, Café, Pizarra" className="sm:col-span-2" />
        <label className="flex items-center gap-3 text-sm font-bold sm:col-span-2">
          <input type="checkbox" checked={form.available} onChange={(e) => update('available', e.target.checked)} className="h-5 w-5 accent-forest" />
          Disponible para reservas
        </label>
      </div>
      {error && <p className="mt-5 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}
    </Modal>
  );
}
