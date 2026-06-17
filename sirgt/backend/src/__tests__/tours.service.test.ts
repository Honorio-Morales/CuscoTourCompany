import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ToursService } from '../services/tours.service';
import { prisma } from '../config/database';
import { AppError } from '../utils/errors';

vi.mock('../config/database', () => ({
  prisma: {
    tour: {
      findMany: vi.fn(),
      findUnique: vi.fn(),
      count: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
    },
  },
}));

describe('ToursService', () => {
  let toursService: ToursService;

  beforeEach(() => {
    toursService = new ToursService();
    vi.clearAllMocks();
  });

  describe('findAll', () => {
    it('debe retornar tours paginados', async () => {
      const mockTours = [
        { id: '1', titulo: 'Test Tour', precio: 100, publicado: true },
        { id: '2', titulo: 'Test Tour 2', precio: 200, publicado: true },
      ];

      (prisma.tour.findMany as any).mockResolvedValue(mockTours);
      (prisma.tour.count as any).mockResolvedValue(2);

      const result = await toursService.findAll(1, 10);
      expect(result.tours).toHaveLength(2);
      expect(result.total).toBe(2);
      expect(result.page).toBe(1);
    });

    it('debe filtrar por publicado', async () => {
      (prisma.tour.findMany as any).mockResolvedValue([]);
      (prisma.tour.count as any).mockResolvedValue(0);

      await toursService.findAll(1, 10, true);
      expect(prisma.tour.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { publicado: true },
        })
      );
    });
  });

  describe('create', () => {
    it('debe crear un tour exitosamente', async () => {
      const tourData = {
        titulo: 'Nuevo Tour', descripcion: 'Descripción del tour',
        duracion: '1 día', precio: 100, capacidad: 20, destino: 'Cusco',
      };

      (prisma.tour.create as any).mockResolvedValue({ id: '1', ...tourData });

      const result = await toursService.create(tourData);
      expect(result.id).toBe('1');
      expect(prisma.tour.create).toHaveBeenCalledWith({ data: tourData });
    });
  });

  describe('findById', () => {
    it('debe retornar un tour por ID', async () => {
      const mockTour = { id: '1', titulo: 'Test Tour' };
      (prisma.tour.findUnique as any).mockResolvedValue(mockTour);

      const result = await toursService.findById('1');
      expect(result.titulo).toBe('Test Tour');
    });

    it('debe lanzar error si no existe', async () => {
      (prisma.tour.findUnique as any).mockResolvedValue(null);

      await expect(toursService.findById('999')).rejects.toThrow(AppError);
    });
  });
});
