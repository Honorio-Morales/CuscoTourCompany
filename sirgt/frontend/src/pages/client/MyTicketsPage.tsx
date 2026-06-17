import { useState, useEffect } from 'react';
import { ticketsService } from '../../services/tickets.service';
import { Ticket, TicketPriority, TicketStatus } from '../../types';
import { Plus, MessageCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const statusColors: Record<TicketStatus, string> = {
  [TicketStatus.ABIERTO]: 'bg-red-50 text-[#EF4444]',
  [TicketStatus.ASIGNADO]: 'bg-amber-50 text-[#F59E0B]',
  [TicketStatus.RESUELTO]: 'bg-green-50 text-[#22C55E]',
  [TicketStatus.CERRADO]: 'bg-gray-50 text-[#64748B]',
};

export default function MyTicketsPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ asunto: '', descripcion: '', prioridad: 'MEDIA' });
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [comment, setComment] = useState('');

  useEffect(() => {
    loadTickets();
  }, []);

  const loadTickets = async () => {
    try {
      const response = await ticketsService.findAll(1, 50);
      setTickets(response.data);
    } catch {
      toast.error('Error al cargar tickets');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await ticketsService.create(form);
      toast.success('Ticket creado');
      setShowForm(false);
      setForm({ asunto: '', descripcion: '', prioridad: 'MEDIA' });
      loadTickets();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Error al crear ticket');
    }
  };

  const handleAddComment = async () => {
    if (!selectedTicket || !comment.trim()) return;
    try {
      await ticketsService.addComment(selectedTicket.id, comment);
      setComment('');
      const updated = await ticketsService.findById(selectedTicket.id);
      setSelectedTicket(updated.data);
      toast.success('Comentario agregado');
    } catch {
      toast.error('Error al agregar comentario');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2563EB]"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="section-title">Mis Tickets</h1>
        <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2">
          <Plus className="h-4 w-4" /> Nuevo Ticket
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-3">
          {tickets.map((ticket) => (
            <div
              key={ticket.id}
              className={`card p-4 cursor-pointer hover:bg-gray-50 ${selectedTicket?.id === ticket.id ? 'ring-2 ring-[#2563EB]' : ''}`}
              onClick={() => setSelectedTicket(ticket)}
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-medium">{ticket.asunto}</h3>
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[ticket.estado]}`}>
                  {ticket.estado}
                </span>
              </div>
              <p className="text-sm text-[#64748B] line-clamp-2 mb-2">{ticket.descripcion}</p>
              <div className="flex items-center gap-4 text-xs text-[#64748B]">
                <span className="flex items-center gap-1">
                  <MessageCircle className="h-3 w-3" /> {ticket.comentarios?.length || 0}
                </span>
                <span>{new Date(ticket.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          ))}
          {tickets.length === 0 && (
            <div className="card p-12 text-center">
              <p className="text-[#64748B] mb-4">No tienes tickets</p>
            </div>
          )}
        </div>

        <div className="card p-6">
          {selectedTicket ? (
            <>
              <h2 className="text-lg font-semibold mb-4">{selectedTicket.asunto}</h2>
              <p className="text-sm text-[#64748B] mb-4">{selectedTicket.descripcion}</p>

              <div className="space-y-3 mb-4">
                {selectedTicket.comentarios?.map((c) => (
                  <div key={c.id} className="bg-[#F8FAFC] p-3 rounded-lg">
                    <p className="text-xs text-[#64748B] mb-1">{c.usuario?.nombre} - {new Date(c.createdAt).toLocaleString()}</p>
                    <p className="text-sm">{c.contenido}</p>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <textarea className="input-field text-sm" rows={2} placeholder="Escribe un comentario..."
                  value={comment} onChange={(e) => setComment(e.target.value)} />
                <button onClick={handleAddComment} className="btn-primary text-sm whitespace-nowrap">Enviar</button>
              </div>
            </>
          ) : (
            <div className="flex items-center justify-center h-full text-[#64748B] py-20">
              Selecciona un ticket para ver detalles
            </div>
          )}
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-lg">
            <h2 className="text-xl font-semibold mb-4">Nuevo Ticket</h2>
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Asunto</label>
                <input className="input-field" value={form.asunto} onChange={(e) => setForm({ ...form, asunto: e.target.value })} required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Descripción</label>
                <textarea className="input-field" rows={3} value={form.descripcion} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Prioridad</label>
                <select className="input-field" value={form.prioridad} onChange={(e) => setForm({ ...form, prioridad: e.target.value })}>
                  <option value="BAJA">Baja</option>
                  <option value="MEDIA">Media</option>
                  <option value="ALTA">Alta</option>
                  <option value="CRITICA">Crítica</option>
                </select>
              </div>
              <div className="flex gap-3 justify-end">
                <button type="button" onClick={() => setShowForm(false)} className="btn-outline">Cancelar</button>
                <button type="submit" className="btn-primary">Crear Ticket</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
