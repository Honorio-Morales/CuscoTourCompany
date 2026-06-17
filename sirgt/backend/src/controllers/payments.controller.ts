import { Request, Response, NextFunction } from 'express';
import { PaymentsService } from '../services/payments.service';
import { ApiResponse } from '../utils/apiResponse';

const paymentsService = new PaymentsService();

export class PaymentsController {
  async findAll(req: Request, res: Response, next: NextFunction) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;
      const result = await paymentsService.findAll(page, limit);
      ApiResponse.paginated(res, result.payments, result.total, result.page, result.limit);
    } catch (error) {
      next(error);
    }
  }

  async findById(req: Request, res: Response, next: NextFunction) {
    try {
      const payment = await paymentsService.findById(req.params.id as string);
      ApiResponse.success(res, payment);
    } catch (error) {
      next(error);
    }
  }

  async register(req: Request, res: Response, next: NextFunction) {
    try {
      const payment = await paymentsService.register(req.body);
      ApiResponse.success(res, payment, 'Pago registrado exitosamente', 201);
    } catch (error) {
      next(error);
    }
  }

  async validate(req: Request, res: Response, next: NextFunction) {
    try {
      const { estado, observaciones } = req.body;
      const payment = await paymentsService.validate(req.params.id as string, estado, observaciones);
      ApiResponse.success(res, payment, `Pago ${estado === 'VALIDADO' ? 'validado' : 'rechazado'} exitosamente`);
    } catch (error) {
      next(error);
    }
  }
}
