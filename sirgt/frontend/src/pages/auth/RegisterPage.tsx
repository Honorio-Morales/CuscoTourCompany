import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Compass } from 'lucide-react';
import toast from 'react-hot-toast';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nombre: '', apellido: '', email: '', password: '',
    documento: '', telefono: '', direccion: '',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password.length < 8) {
      toast.error('La contraseña debe tener al menos 8 caracteres');
      return;
    }
    setLoading(true);
    try {
      await register(form);
      toast.success('Registro exitoso');
      navigate('/dashboard');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Error al registrarse');
    } finally {
      setLoading(false);
    }
  };

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2">
            <Compass className="h-10 w-10 text-[#2563EB]" />
            <span className="text-2xl font-bold text-[#0F172A]">SIRGT</span>
          </Link>
          <p className="mt-2 text-[#64748B]">Crea tu cuenta</p>
        </div>

        <div className="card p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#0F172A] mb-1">Nombre</label>
                <input className="input-field" placeholder="Juan" value={form.nombre}
                  onChange={(e) => updateField('nombre', e.target.value)} required />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0F172A] mb-1">Apellido</label>
                <input className="input-field" placeholder="Pérez" value={form.apellido}
                  onChange={(e) => updateField('apellido', e.target.value)} required />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#0F172A] mb-1">Correo Electrónico</label>
              <input type="email" className="input-field" placeholder="correo@ejemplo.com" value={form.email}
                onChange={(e) => updateField('email', e.target.value)} required />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#0F172A] mb-1">Contraseña</label>
              <input type="password" className="input-field" placeholder="Mínimo 8 caracteres" value={form.password}
                onChange={(e) => updateField('password', e.target.value)} required />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#0F172A] mb-1">Documento</label>
                <input className="input-field" placeholder="DNI / CE" value={form.documento}
                  onChange={(e) => updateField('documento', e.target.value)} required />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0F172A] mb-1">Teléfono</label>
                <input className="input-field" placeholder="+51 999 999 999" value={form.telefono}
                  onChange={(e) => updateField('telefono', e.target.value)} required />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#0F172A] mb-1">Dirección</label>
              <input className="input-field" placeholder="Dirección (opcional)" value={form.direccion}
                onChange={(e) => updateField('direccion', e.target.value)} />
            </div>

            <button type="submit" className="btn-primary w-full" disabled={loading}>
              {loading ? 'Registrando...' : 'Crear Cuenta'}
            </button>
          </form>

          <p className="text-center text-sm text-[#64748B] mt-6">
            ¿Ya tienes cuenta?{' '}
            <Link to="/login" className="text-[#2563EB] hover:underline">Inicia Sesión</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
