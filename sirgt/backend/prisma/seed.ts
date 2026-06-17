import { PrismaClient, Role } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const adminPassword = await bcrypt.hash('Admin123456', 12);

  const admin = await prisma.usuario.upsert({
    where: { email: 'admin@sirgt.com' },
    update: {},
    create: {
      email: 'admin@sirgt.com',
      password: adminPassword,
      nombre: 'Admin',
      apellido: 'SIRGT',
      documento: '00000000',
      telefono: '999999999',
      role: Role.ADMINISTRADOR,
    },
  });

  const tours = [
    {
      titulo: 'City Tour Cusco Imperial',
      descripcion: 'Recorre los lugares más emblemáticos de la ciudad del Cusco, incluyendo la Plaza de Armas, el Templo del Sol y Sacsayhuamán.',
      duracion: '1 día',
      precio: 45.00,
      capacidad: 20,
      incluye: ['Guía profesional', 'Transporte', 'Entradas a lugares turísticos'],
      noIncluye: ['Alimentación', 'Gastos personales'],
      destino: 'Cusco',
      categoria: 'City Tour',
      publicado: true,
    },
    {
      titulo: 'Camino Inca a Machu Picchu',
      descripcion: 'La experiencia clásica de 4 días caminando por el Camino Inca hasta llegar a la ciudad perdida de Machu Picchu.',
      duracion: '4 días / 3 noches',
      precio: 350.00,
      capacidad: 15,
      incluye: ['Guía profesional', 'Camping', 'Alimentación', 'Entrada a Machu Picchu'],
      noIncluye: ['Bastones de caminata', 'Seguro de viaje'],
      destino: 'Machu Picchu',
      categoria: 'Aventura',
      publicado: true,
    },
    {
      titulo: 'Valle Sagrado de los Incas',
      descripcion: 'Recorre los increíbles valles y pueblos del Valle Sagrado incluyendo Pisac, Urubamba, Ollantaytambo y Chinchero.',
      duracion: '2 días / 1 noche',
      precio: 120.00,
      capacidad: 25,
      incluye: ['Guía profesional', 'Transporte', 'Entradas', 'Hospedaje'],
      noIncluye: ['Alimentación', 'Gastos personales'],
      destino: 'Valle Sagrado',
      categoria: 'Cultural',
      publicado: true,
    },
    {
      titulo: 'Montaña de Colores',
      descripcion: 'Excursión de un día a la impresionante Montaña de Colores (Vinicunca) a más de 5,000 msnm.',
      duracion: '1 día',
      precio: 65.00,
      capacidad: 20,
      incluye: ['Transporte', 'Guía', 'Desayuno', 'Almuerzo'],
      noIncluye: ['Bastones', 'Gastos personales'],
      destino: 'Vinicunca',
      categoria: 'Aventura',
      publicado: true,
    },
    {
      titulo: 'Laguna Humantay',
      descripcion: 'Caminata de un día hasta la hermosa Laguna Humantay, de aguas turquesas rodeada de nevados.',
      duracion: '1 día',
      precio: 55.00,
      capacidad: 20,
      incluye: ['Transporte', 'Guía', 'Desayuno', 'Almuerzo'],
      noIncluye: ['Bastones', 'Gastos personales'],
      destino: 'Humantay',
      categoria: 'Aventura',
      publicado: true,
    },
  ];

  const existingTours = await prisma.tour.count();
  if (existingTours === 0) {
    for (const tour of tours) {
      await prisma.tour.create({ data: tour });
    }
  }

  console.log('Seed completado exitosamente');
  console.log(`Admin: admin@sirgt.com / Admin123456`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
