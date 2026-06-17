import { useState, useEffect } from 'react';
import api from '../../services/api';
import { User, Role, PaginatedResponse } from '../../types';
import { Plus, Pencil, Trash2, Search } from 'lucide-react';
import toast from 'react-hot-toast';

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [form, setForm] = useState({
    email: '', password: '', nombre: '', apellido: '',
    documento: '', telefono: '', role: Role.CLIENTE,
  });

  useEffect(() => {
    loadUsers();
  }, [page]);

  const loadUsers = async () => {
    try {
      const response = await api.get<PaginatedResponse<User>>(`/users?page=${page}&limit=10`);
      setUsers(response.data.data);
      setTotalPages(response.data.pagination.totalPages);
    } catch {
      toast.error('Error al cargar usuarios');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingUser) {
        await api.patch(`/users/${editingUser.id}`, form);
        toast.success('Usuario actualizado');
      } else {
        await api.post('/users', form);
        toast.success('Usuario creado');
      }
      setShowModal(false);
      setEditingUser(null);
      setForm({ email: '', password: '', nombre: '', apellido: '', documento: '', telefono: '', role: Role.CLIENTE });
      loadUsers();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Error al guardar');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Desactivar este usuario?')) return;
    try {
      await api.delete(`/users/${id}`);
      toast.success('Usuario desactivado');
      loadUsers();
    } catch {
      toast.error('Error al desactivar usuario');
    }
  };

  const openEdit = (user: User) => {
    setEditingUser(user);
    setForm({
      email: user.email, password: '', nombre: user.nombre,
      apellido: user.apellido, documento: '', telefono: '', role: user.role,
    });
    setShowModal(true);
  };

  const filtered = users.filter((u) =>
    u.nombre.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="section-title">Gestión de Usuarios</h1>
        <button onClick={() => { setEditingUser(null); setShowModal(true); setForm({ email: '', password: '', nombre: '', apellido: '', documento: '', telefono: '', role: Role.CLIENTE }); }}
          className="btn-primary flex items-center gap-2">
          <Plus className="h-4 w-4" /> Nuevo Usuario
        </button>
      </div>

      <div className="card p-6">
        <div className="flex items-center gap-2 mb-4">
          <Search className="h-5 w-5 text-[#64748B]" />
          <input className="input-field" placeholder="Buscar usuarios..." value={search}
            onChange={(e) => setSearch(e.target.value)} />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-[#64748B]">
                <th className="text-left py-3 px-2">Nombre</th>
                <th className="text-left py-3 px-2">Email</th>
                <th className="text-left py-3 px-2">Rol</th>
                <th className="text-left py-3 px-2">Estado</th>
                <th className="text-right py-3 px-2">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((user) => (
                <tr key={user.id} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="py-3 px-2">{user.nombre} {user.apellido}</td>
                  <td className="py-3 px-2 text-[#64748B]">{user.email}</td>
                  <td className="py-3 px-2">
                    <span className="px-2 py-1 bg-blue-50 text-[#2563EB] rounded-full text-xs font-medium">
                      {user.role}
                    </span>
                  </td>
                  <td className="py-3 px-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${user.activo !== false ? 'bg-green-50 text-[#22C55E]' : 'bg-red-50 text-[#EF4444]'}`}>
                      {user.activo !== false ? 'Activo' : 'Inactivo'}
                    </span>
                  </td>
                  <td className="py-3 px-2 text-right">
                    <button onClick={() => openEdit(user)} className="p-1 hover:text-[#2563EB]"><Pencil className="h-4 w-4" /></button>
                    <button onClick={() => handleDelete(user.id)} className="p-1 hover:text-[#EF4444] ml-1"><Trash2 className="h-4 w-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex justify-between items-center mt-4">
          <button disabled={page <= 1} onClick={() => setPage(page - 1)} className="btn-outline text-sm">Anterior</button>
          <span className="text-sm text-[#64748B]">Página {page} de {totalPages}</span>
          <button disabled={page >= totalPages} onClick={() => setPage(page + 1)} className="btn-outline text-sm">Siguiente</button>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-semibold mb-4">{editingUser ? 'Editar Usuario' : 'Nuevo Usuario'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Nombre</label>
                  <input className="input-field" value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} required />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Apellido</label>
                  <input className="input-field" value={form.apellido} onChange={(e) => setForm({ ...form, apellido: e.target.value })} required />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input type="email" className="input-field" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required={!editingUser} disabled={!!editingUser} />
              </div>
              {!editingUser && (
                <div>
                  <label className="block text-sm font-medium mb-1">Contraseña</label>
                  <input type="password" className="input-field" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required={!editingUser} />
                </div>
              )}
              <div>
                <label className="block text-sm font-medium mb-1">Rol</label>
                <select className="input-field" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value as Role })}>
                  <option value={Role.CLIENTE}>Cliente</option>
                  <option value={Role.OPERADOR}>Operador</option>
                  <option value={Role.ADMINISTRADOR}>Administrador</option>
                </select>
              </div>
              <div className="flex gap-3 justify-end">
                <button type="button" onClick={() => setShowModal(false)} className="btn-outline">Cancelar</button>
                <button type="submit" className="btn-primary">{editingUser ? 'Actualizar' : 'Crear'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
