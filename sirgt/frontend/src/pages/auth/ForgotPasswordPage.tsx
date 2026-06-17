import { useState } from 'react';
import { Link } from 'react-router-dom';
import { authService } from '../../services/auth.service';
import { Compass } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await authService.forgotPassword(email);
      setSent(true);
      toast.success('Revisa tu correo para las instrucciones');
    } catch {
      toast.error('Error al procesar la solicitud');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2">
            <Compass className="h-10 w-10 text-[#2563EB]" />
            <span className="text-2xl font-bold text-[#0F172A]">SIRGT</span>
          </Link>
        </div>

        <div className="card p-8">
          {sent ? (
            <div className="text-center">
              <h2 className="text-xl font-semibold text-[#0F172A] mb-2">Correo Enviado</h2>
              <p className="text-[#64748B] mb-6">
                Si el correo está registrado, recibirás instrucciones para restablecer tu contraseña.
              </p>
              <Link to="/login" className="text-[#2563EB] hover:underline">Volver al inicio de sesión</Link>
            </div>
          ) : (
            <>
              <h2 className="text-xl font-semibold text-[#0F172A] mb-2">Recuperar Contraseña</h2>
              <p className="text-[#64748B] mb-6">Ingresa tu correo y te enviaremos instrucciones</p>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#0F172A] mb-1">Correo Electrónico</label>
                  <input type="email" className="input-field" placeholder="correo@ejemplo.com"
                    value={email} onChange={(e) => setEmail(e.target.value)} required />
                </div>
                <button type="submit" className="btn-primary w-full" disabled={loading}>
                  {loading ? 'Enviando...' : 'Enviar Instrucciones'}
                </button>
              </form>
              <p className="text-center text-sm mt-4">
                <Link to="/login" className="text-[#2563EB] hover:underline">Volver al inicio de sesión</Link>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
