import { Request, Response, NextFunction } from 'express';
import { ClientsService } from '../services/clients.service';
import { ApiResponse } from '../utils/apiResponse';

const clientsService = new ClientsService();

export class ClientsController {
  async findAll(req: Request, res: Response, next: NextFunction) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;
      const result = await clientsService.findAll(page, limit);
      ApiResponse.paginated(res, result.clients, result.total, result.page, result.limit);
    } catch (error) {
      next(error);
    }
  }

  async findById(req: Request, res: Response, next: NextFunction) {
    try {
      const client = await clientsService.findById(req.params.id as string);
      ApiResponse.success(res, client);
    } catch (error) {
      next(error);
    }
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const client = await clientsService.create(req.body);
      ApiResponse.success(res, client, 'Cliente registrado exitosamente', 201);
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const client = await clientsService.update(req.params.id as string, req.body);
      ApiResponse.success(res, client, 'Cliente actualizado exitosamente');
    } catch (error) {
      next(error);
    }
  }

  async getHistory(req: Request, res: Response, next: NextFunction) {
    try {
      const history = await clientsService.getHistory(req.params.id as string);
      ApiResponse.success(res, history);
    } catch (error) {
      next(error);
    }
  }
}
