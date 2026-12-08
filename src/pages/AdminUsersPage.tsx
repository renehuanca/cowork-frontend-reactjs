import { Pencil, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { coworkApi } from "../api/coworkApi";
import { UserFormModal } from "../components/users/UserFormModal";
import type { UserFormData } from "../components/users/UserFormModal";
import { Button } from "../components/ui";
import type { User } from "../types";
import { getSession } from "../utils/session";

const roleLabel = {
  ADMIN: "Administrador",
  RECEPTIONIST: "Recepcionista",
};

const roleStyle = {
  ADMIN: "bg-emerald-50 text-emerald-700",
  RECEPTIONIST: "bg-sky-50 text-sky-700",
};

export function AdminUsersPage() {
  const session = getSession();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<User | null>(null);

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      setUsers(await coworkApi.getUsers());
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "No se pudieron cargar los usuarios.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const openCreate = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (user: User) => {
    setEditing(user);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditing(null);
  };

  const save = async (data: UserFormData) => {
    if (editing) {
      await coworkApi.updateUser(editing.id, {
        name: data.name,
        email: data.email,
        role: data.role,
        password: data.password || undefined,
      });
    } else {
      await coworkApi.createUser(data);
    }
    await load();
  };

  const remove = async (user: User) => {
    if (!window.confirm(`¿Eliminar el usuario "${user.name}"?`)) return;
    try {
      setActionError("");
      await coworkApi.deleteUser(user.id);
      await load();
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : "No se pudo eliminar el usuario.",
      );
    }
  };

  return (
    <section className="p-5 sm:p-8 lg:p-10">
      <p className="text-xs font-bold tracking-[.18em] text-clay">GESTIÓN</p>
      <h1 className="mt-2 font-display text-4xl">Usuarios</h1>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-ink/60">
          Administra quién puede entrar al panel y con qué rol.
        </p>
        <Button onClick={openCreate}>
          <Plus size={16} /> Nuevo usuario
        </Button>
      </div>

      {(error || actionError) && (
        <p className="mt-4 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {actionError || error}
        </p>
      )}

      <div className="mt-8 overflow-x-auto rounded-2xl bg-white shadow-sm">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead className="border-b border-ink/5 text-xs uppercase tracking-wider text-ink/45">
            <tr>
              <th className="p-5">Nombre</th>
              <th>Correo</th>
              <th>Rol</th>
              <th className="pr-5 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => {
              const isSelf = user.id === session?.id;
              return (
                <tr key={user.id} className="border-b border-ink/5 last:border-0">
                  <td className="p-5">
                    <b className="block">
                      {user.name}
                      {isSelf && (
                        <span className="ml-2 rounded-full bg-sand px-2 py-0.5 text-xs font-bold text-ink/55">
                          Tú
                        </span>
                      )}
                    </b>
                  </td>
                  <td className="text-ink/70">{user.email}</td>
                  <td>
                    <span
                      className={`inline-block rounded-full px-2.5 py-1 text-xs font-bold ${roleStyle[user.role]}`}
                    >
                      {roleLabel[user.role]}
                    </span>
                  </td>
                  <td className="pr-5">
                    <div className="flex justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => openEdit(user)}
                        aria-label={`Editar ${user.name}`}
                        className="rounded-lg p-2 text-ink/50 transition-colors hover:bg-sand hover:text-forest"
                      >
                        <Pencil size={16} />
                      </button>
                      {!isSelf && (
                        <button
                          type="button"
                          onClick={() => void remove(user)}
                          aria-label={`Eliminar ${user.name}`}
                          className="rounded-lg p-2 text-ink/50 transition-colors hover:bg-rose-50 hover:text-rose-600"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {loading && (
          <p className="px-5 py-8 text-center text-sm text-ink/55">
            Cargando usuarios...
          </p>
        )}
        {!loading && !error && users.length === 0 && (
          <p className="px-5 py-8 text-center text-sm text-ink/55">
            Todavía no hay usuarios registrados.
          </p>
        )}
      </div>

      {formOpen && (
        <UserFormModal
          user={editing ?? undefined}
          lockRole={editing?.id === session?.id}
          onClose={closeForm}
          onSave={save}
        />
      )}
    </section>
  );
}
