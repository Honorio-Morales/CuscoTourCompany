import { Request, Response, NextFunction } from 'express';
import { ReservationsService } from '../services/reservations.service';
import { ApiResponse } from '../utils/apiResponse';

const reservationsService = new ReservationsService();

export class ReservationsController {
  async findAll(req: Request, res: Response, next: NextFunction) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;
      const userId = req.user?.role === 'CLIENTE' ? req.user.userId : undefined;
      const result = await reservationsService.findAll(page, limit, userId);
      ApiResponse.paginated(res, result.reservations, result.total, result.page, result.limit);
    } catch (error) {
      next(error);
    }
  }

  async findById(req: Request, res: Response, next: NextFunction) {
    try {
      const reservation = await reservationsService.findById(req.params.id as string);
      ApiResponse.success(res, reservation);
    } catch (error) {
      next(error);
    }
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const data = {
        ...req.body,
        fechaViaje: new Date(req.body.fechaViaje),
        usuarioId: req.user!.userId,
      };
      const reservation = await reservationsService.create(data);
      ApiResponse.success(res, reservation, 'Reserva creada exitosamente', 201);
    } catch (error) {
      next(error);
    }
  }

  async confirm(req: Request, res: Response, next: NextFunction) {
    try {
      const reservation = await reservationsService.confirm(req.params.id as string);
      ApiResponse.success(res, reservation, 'Reserva confirmada exitosamente');
    } catch (error) {
      next(error);
    }
  }

  async cancel(req: Request, res: Response, next: NextFunction) {
    try {
      const reservation = await reservationsService.cancel(req.params.id as string);
      ApiResponse.success(res, reservation, 'Reserva cancelada exitosamente');
    } catch (error) {
      next(error);
    }
  }
}
