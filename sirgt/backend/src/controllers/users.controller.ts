import { Request, Response, NextFunction } from 'express';
import { UsersService } from '../services/users.service';
import { ApiResponse } from '../utils/apiResponse';

const usersService = new UsersService();

export class UsersController {
  async findAll(req: Request, res: Response, next: NextFunction) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;
      const result = await usersService.findAll(page, limit);
      ApiResponse.paginated(res, result.users, result.total, result.page, result.limit);
    } catch (error) {
      next(error);
    }
  }

  async findById(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await usersService.findById(req.params.id as string);
      ApiResponse.success(res, user);
    } catch (error) {
      next(error);
    }
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await usersService.create(req.body);
      ApiResponse.success(res, user, 'Usuario creado exitosamente', 201);
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await usersService.update(req.params.id as string, req.body);
      ApiResponse.success(res, user, 'Usuario actualizado exitosamente');
    } catch (error) {
      next(error);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      await usersService.delete(req.params.id as string);
      ApiResponse.success(res, null, 'Usuario desactivado exitosamente');
    } catch (error) {
      next(error);
    }
  }
}
