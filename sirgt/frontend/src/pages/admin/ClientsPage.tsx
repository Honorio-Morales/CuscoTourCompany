import { useState, useEffect } from 'react';
import api from '../../services/api';
import { Cliente, PaginatedResponse } from '../../types';
import { Plus, Search, Eye } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ClientsPage() {
  const [clients, setClients] = useState<Cliente[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');
  const [selectedClient, setSelectedClient] = useState<Cliente | null>(null);

  useEffect(() => {
    loadClients();
  }, [page]);

  const loadClients = async () => {
    try {
      const response = await api.get<PaginatedResponse<Cliente>>(`/clients?page=${page}&limit=10`);
      setClients(response.data.data);
      setTotalPages(response.data.pagination.totalPages);
    } catch {
      toast.error('Error al cargar clientes');
    } finally {
      setLoading(false);
    }
  };

  const filtered = clients.filter((c) =>
    `${c.nombre} ${c.apellido}`.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1 className="section-title mb-6">Gestión de Clientes</h1>

      <div className="card p-6">
        <div className="flex items-center gap-2 mb-4">
          <Search className="h-5 w-5 text-[#64748B]" />
          <input className="input-field" placeholder="Buscar clientes..." value={search}
            onChange={(e) => setSearch(e.target.value)} />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-[#64748B]">
                <th className="text-left py-3 px-2">Nombre</th>
                <th className="text-left py-3 px-2">Email</th>
                <th className="text-left py-3 px-2">Teléfono</th>
                <th className="text-left py-3 px-2">Documento</th>
                <th className="text-right py-3 px-2">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((client) => (
                <tr key={client.id} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="py-3 px-2 font-medium">{client.nombre} {client.apellido}</td>
                  <td className="py-3 px-2 text-[#64748B]">{client.email}</td>
                  <td className="py-3 px-2 text-[#64748B]">{client.telefono}</td>
                  <td className="py-3 px-2 text-[#64748B]">{client.documento}</td>
                  <td className="py-3 px-2 text-right">
                    <button onClick={() => setSelectedClient(client)} className="p-1 hover:text-[#2563EB]">
                      <Eye className="h-4 w-4" />
                    </button>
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

      {selectedClient && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <h2 className="text-xl font-semibold mb-4">Detalle del Cliente</h2>
            <div className="space-y-3">
              <div><span className="text-sm text-[#64748B]">Nombre:</span> <p className="font-medium">{selectedClient.nombre} {selectedClient.apellido}</p></div>
              <div><span className="text-sm text-[#64748B]">Email:</span> <p className="font-medium">{selectedClient.email}</p></div>
              <div><span className="text-sm text-[#64748B]">Teléfono:</span> <p className="font-medium">{selectedClient.telefono}</p></div>
              <div><span className="text-sm text-[#64748B]">Documento:</span> <p className="font-medium">{selectedClient.documento}</p></div>
              {selectedClient.direccion && <div><span className="text-sm text-[#64748B]">Dirección:</span> <p className="font-medium">{selectedClient.direccion}</p></div>}
              <div><span className="text-sm text-[#64748B]">Registrado:</span> <p className="font-medium">{new Date(selectedClient.createdAt).toLocaleDateString()}</p></div>
            </div>
            <button onClick={() => setSelectedClient(null)} className="btn-primary w-full mt-6">Cerrar</button>
          </div>
        </div>
      )}
    </div>
  );
}
