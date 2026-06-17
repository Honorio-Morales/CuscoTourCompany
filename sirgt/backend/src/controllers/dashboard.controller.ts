import { Request, Response, NextFunction } from 'express';
import { DashboardService } from '../services/dashboard.service';
import { ApiResponse } from '../utils/apiResponse';

const dashboardService = new DashboardService();

export class DashboardController {
  async getKpis(req: Request, res: Response, next: NextFunction) {
    try {
      const kpis = await dashboardService.getKpis();
      ApiResponse.success(res, kpis);
    } catch (error) {
      next(error);
    }
  }

  async getMonthlyReservations(req: Request, res: Response, next: NextFunction) {
    try {
      const year = parseInt(req.query.year as string) || new Date().getFullYear();
      const data = await dashboardService.getMonthlyReservations(year);
      ApiResponse.success(res, data);
    } catch (error) {
      next(error);
    }
  }

  async getRecentReservations(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await dashboardService.getRecentReservations();
      ApiResponse.success(res, data);
    } catch (error) {
      next(error);
    }
  }

  async getTourStats(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await dashboardService.getTourStats();
      ApiResponse.success(res, data);
    } catch (error) {
      next(error);
    }
  }
}
