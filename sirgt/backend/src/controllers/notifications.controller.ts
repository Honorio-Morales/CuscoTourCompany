import { Request, Response, NextFunction } from 'express';
import { NotificationsService } from '../services/notifications.service';
import { ApiResponse } from '../utils/apiResponse';

const notificationsService = new NotificationsService();

export class NotificationsController {
  async findAll(req: Request, res: Response, next: NextFunction) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 20;
      const result = await notificationsService.findAllByUser(req.user!.userId, page, limit);
      ApiResponse.success(res, result);
    } catch (error) {
      next(error);
    }
  }

  async markAsRead(req: Request, res: Response, next: NextFunction) {
    try {
      await notificationsService.markAsRead(req.params.id as string, req.user!.userId);
      ApiResponse.success(res, null, 'Notificación marcada como leída');
    } catch (error) {
      next(error);
    }
  }

  async markAllAsRead(req: Request, res: Response, next: NextFunction) {
    try {
      await notificationsService.markAllAsRead(req.user!.userId);
      ApiResponse.success(res, null, 'Todas las notificaciones marcadas como leídas');
    } catch (error) {
      next(error);
    }
  }
}
