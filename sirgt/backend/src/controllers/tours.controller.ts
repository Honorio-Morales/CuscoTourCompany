import { Request, Response, NextFunction } from 'express';
import { ToursService } from '../services/tours.service';
import { ApiResponse } from '../utils/apiResponse';

const toursService = new ToursService();

export class ToursController {
  async findAll(req: Request, res: Response, next: NextFunction) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;
      const publicado = req.query.publicado !== undefined ? req.query.publicado === 'true' : undefined;
      const result = await toursService.findAll(page, limit, publicado);
      ApiResponse.paginated(res, result.tours, result.total, result.page, result.limit);
    } catch (error) {
      next(error);
    }
  }

  async findById(req: Request, res: Response, next: NextFunction) {
    try {
      const tour = await toursService.findById(req.params.id as string);
      ApiResponse.success(res, tour);
    } catch (error) {
      next(error);
    }
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const tour = await toursService.create(req.body);
      ApiResponse.success(res, tour, 'Tour creado exitosamente', 201);
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const tour = await toursService.update(req.params.id as string, req.body);
      ApiResponse.success(res, tour, 'Tour actualizado exitosamente');
    } catch (error) {
      next(error);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      await toursService.delete(req.params.id as string);
      ApiResponse.success(res, null, 'Tour eliminado exitosamente');
    } catch (error) {
      next(error);
    }
  }

  async publish(req: Request, res: Response, next: NextFunction) {
    try {
      const tour = await toursService.publish(req.params.id as string);
      ApiResponse.success(res, tour, 'Estado de publicación actualizado');
    } catch (error) {
      next(error);
    }
  }
}
