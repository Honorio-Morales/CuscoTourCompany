import { Request, Response, NextFunction } from 'express';
import { TicketsService } from '../services/tickets.service';
import { ApiResponse } from '../utils/apiResponse';

const ticketsService = new TicketsService();

export class TicketsController {
  async findAll(req: Request, res: Response, next: NextFunction) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;
      const userId = req.user?.role === 'CLIENTE' ? req.user.userId : undefined;
      const result = await ticketsService.findAll(page, limit, userId);
      ApiResponse.paginated(res, result.tickets, result.total, result.page, result.limit);
    } catch (error) {
      next(error);
    }
  }

  async findById(req: Request, res: Response, next: NextFunction) {
    try {
      const ticket = await ticketsService.findById(req.params.id as string);
      ApiResponse.success(res, ticket);
    } catch (error) {
      next(error);
    }
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const data = { ...req.body, usuarioId: req.user!.userId };
      const ticket = await ticketsService.create(data);
      ApiResponse.success(res, ticket, 'Ticket creado exitosamente', 201);
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const ticket = await ticketsService.update(req.params.id as string, req.body);
      ApiResponse.success(res, ticket, 'Ticket actualizado exitosamente');
    } catch (error) {
      next(error);
    }
  }

  async addComment(req: Request, res: Response, next: NextFunction) {
    try {
      const comment = await ticketsService.addComment(req.params.id as string, {
        contenido: req.body.contenido,
        usuarioId: req.user!.userId,
      });
      ApiResponse.success(res, comment, 'Comentario agregado exitosamente', 201);
    } catch (error) {
      next(error);
    }
  }
}
