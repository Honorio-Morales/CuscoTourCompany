import { useState, useEffect } from 'react';
import { toursService } from '../../services/tours.service';
import { Tour } from '../../types';
import { Plus, Pencil, Trash2, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ToursAdminPage() {
  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingTour, setEditingTour] = useState<Tour | null>(null);
  const [form, setForm] = useState({
    titulo: '', descripcion: '', duracion: '', precio: 0,
    capacidad: 1, destino: '', categoria: '', incluye: [] as string[],
    noIncluye: [] as string[], imagen: '',
  });

  useEffect(() => {
    loadTours();
  }, []);

  const loadTours = async () => {
    try {
      const response = await toursService.findAll(1, 100);
      setTours(response.data);
    } catch {
      toast.error('Error al cargar tours');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingTour) {
        await toursService.update(editingTour.id, form);
        toast.success('Tour actualizado');
      } else {
        await toursService.create(form);
        toast.success('Tour creado');
      }
      setShowModal(false);
      setEditingTour(null);
      resetForm();
      loadTours();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Error al guardar');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Eliminar este tour?')) return;
    try {
      await toursService.delete(id);
      toast.success('Tour eliminado');
      loadTours();
    } catch {
      toast.error('Error al eliminar');
    }
  };

  const handlePublish = async (id: string) => {
    try {
      await toursService.publish(id);
      loadTours();
      toast.success('Estado de publicación actualizado');
    } catch {
      toast.error('Error al publicar');
    }
  };

  const openEdit = (tour: Tour) => {
    setEditingTour(tour);
    setForm({
      titulo: tour.titulo, descripcion: tour.descripcion, duracion: tour.duracion,
      precio: tour.precio, capacidad: tour.capacidad, destino: tour.destino,
      categoria: tour.categoria || '', incluye: tour.incluye, noIncluye: tour.noIncluye,
      imagen: tour.imagen || '',
    });
    setShowModal(true);
  };

  const resetForm = () => {
    setForm({ titulo: '', descripcion: '', duracion: '', precio: 0, capacidad: 1, destino: '', categoria: '', incluye: [], noIncluye: [], imagen: '' });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="section-title">Gestión de Tours</h1>
        <button onClick={() => { setEditingTour(null); resetForm(); setShowModal(true); }}
          className="btn-primary flex items-center gap-2">
          <Plus className="h-4 w-4" /> Nuevo Tour
        </button>
      </div>

      <div className="grid gap-4">
        {tours.map((tour) => (
          <div key={tour.id} className="card p-4 flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold text-[#0F172A]">{tour.titulo}</h3>
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${tour.publicado ? 'bg-green-50 text-[#22C55E]' : 'bg-gray-100 text-[#64748B]'}`}>
                  {tour.publicado ? 'Publicado' : 'Borrador'}
                </span>
              </div>
              <p className="text-sm text-[#64748B]">{tour.destino} - {tour.duracion} - S/ {tour.precio.toFixed(2)}</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => handlePublish(tour.id)} className="p-2 hover:text-[#2563EB]" title={tour.publicado ? 'Ocultar' : 'Publicar'}>
                {tour.publicado ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
              <button onClick={() => openEdit(tour)} className="p-2 hover:text-[#2563EB]"><Pencil className="h-4 w-4" /></button>
              <button onClick={() => handleDelete(tour.id)} className="p-2 hover:text-[#EF4444]"><Trash2 className="h-4 w-4" /></button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-semibold mb-4">{editingTour ? 'Editar Tour' : 'Nuevo Tour'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Título</label>
                <input className="input-field" value={form.titulo} onChange={(e) => setForm({ ...form, titulo: e.target.value })} required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Descripción</label>
                <textarea className="input-field" rows={3} value={form.descripcion} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Duración</label>
                  <input className="input-field" value={form.duracion} onChange={(e) => setForm({ ...form, duracion: e.target.value })} required />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Destino</label>
                  <input className="input-field" value={form.destino} onChange={(e) => setForm({ ...form, destino: e.target.value })} required />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Precio (S/)</label>
                  <input type="number" step="0.01" className="input-field" value={form.precio}
                    onChange={(e) => setForm({ ...form, precio: parseFloat(e.target.value) || 0 })} required />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Capacidad</label>
                  <input type="number" className="input-field" value={form.capacidad}
                    onChange={(e) => setForm({ ...form, capacidad: parseInt(e.target.value) || 1 })} required />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Categoría</label>
                <input className="input-field" value={form.categoria} onChange={(e) => setForm({ ...form, categoria: e.target.value })} />
              </div>
              <div className="flex gap-3 justify-end">
                <button type="button" onClick={() => setShowModal(false)} className="btn-outline">Cancelar</button>
                <button type="submit" className="btn-primary">{editingTour ? 'Actualizar' : 'Crear'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
