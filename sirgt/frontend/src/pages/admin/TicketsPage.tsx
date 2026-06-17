import { useState, useEffect } from 'react';
import { ticketsService } from '../../services/tickets.service';
import { Ticket, TicketStatus, TicketPriority } from '../../types';
import toast from 'react-hot-toast';

const priorityColors: Record<TicketPriority, string> = {
  [TicketPriority.BAJA]: 'bg-gray-50 text-[#64748B]',
  [TicketPriority.MEDIA]: 'bg-blue-50 text-[#2563EB]',
  [TicketPriority.ALTA]: 'bg-amber-50 text-[#F59E0B]',
  [TicketPriority.CRITICA]: 'bg-red-50 text-[#EF4444]',
};

const statusColors: Record<TicketStatus, string> = {
  [TicketStatus.ABIERTO]: 'bg-red-50 text-[#EF4444]',
  [TicketStatus.ASIGNADO]: 'bg-amber-50 text-[#F59E0B]',
  [TicketStatus.RESUELTO]: 'bg-green-50 text-[#22C55E]',
  [TicketStatus.CERRADO]: 'bg-gray-50 text-[#64748B]',
};

export default function TicketsPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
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

  const handleStatusChange = async (id: string, estado: TicketStatus) => {
    try {
      await ticketsService.update(id, { estado });
      toast.success('Estado actualizado');
      loadTickets();
    } catch {
      toast.error('Error al actualizar');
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

  return (
    <div>
      <h1 className="section-title mb-6">Mesa de Ayuda - Tickets</h1>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card p-6">
          <h2 className="text-lg font-semibold mb-4">Tickets</h2>
          <div className="space-y-3">
            {tickets.map((ticket) => (
              <div
                key={ticket.id}
                className="p-3 border border-gray-100 rounded-lg cursor-pointer hover:bg-gray-50"
                onClick={() => setSelectedTicket(ticket)}
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-medium text-sm">{ticket.asunto}</h3>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${priorityColors[ticket.prioridad]}`}>
                    {ticket.prioridad}
                  </span>
                </div>
                <p className="text-xs text-[#64748B] line-clamp-2 mb-2">{ticket.descripcion}</p>
                <div className="flex justify-between items-center">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[ticket.estado]}`}>
                    {ticket.estado}
                  </span>
                  <span className="text-xs text-[#64748B]">{new Date(ticket.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
            {tickets.length === 0 && (
              <p className="text-center text-[#64748B] py-8">No hay tickets</p>
            )}
          </div>
        </div>

        <div className="card p-6">
          {selectedTicket ? (
            <>
              <h2 className="text-lg font-semibold mb-4">{selectedTicket.asunto}</h2>
              <div className="flex gap-2 mb-4">
                <select className="input-field text-sm" value={selectedTicket.estado}
                  onChange={(e) => handleStatusChange(selectedTicket.id, e.target.value as TicketStatus)}>
                  <option value={TicketStatus.ABIERTO}>Abierto</option>
                  <option value={TicketStatus.ASIGNADO}>Asignado</option>
                  <option value={TicketStatus.RESUELTO}>Resuelto</option>
                  <option value={TicketStatus.CERRADO}>Cerrado</option>
                </select>
              </div>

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
    </div>
  );
}
