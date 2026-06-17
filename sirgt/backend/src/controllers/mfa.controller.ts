import { Request, Response, NextFunction } from 'express';
import { MfaService } from '../services/mfa.service';
import { ApiResponse } from '../utils/apiResponse';

const mfaService = new MfaService();

export class MfaController {
  async generateSecret(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await mfaService.generateSecret(req.user!.userId, req.user!.email);
      ApiResponse.success(res, result, 'Secreto MFA generado');
    } catch (error) {
      next(error);
    }
  }

  async verifyAndEnable(req: Request, res: Response, next: NextFunction) {
    try {
      const { token } = req.body;
      const result = await mfaService.verifyAndEnable(req.user!.userId, token);
      ApiResponse.success(res, result, 'MFA activado');
    } catch (error) {
      next(error);
    }
  }

  async verify(req: Request, res: Response, next: NextFunction) {
    try {
      const { token } = req.body;
      await mfaService.verifyToken(req.user!.userId, token);
      ApiResponse.success(res, null, 'Código MFA válido');
    } catch (error) {
      next(error);
    }
  }

  async disable(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await mfaService.disable(req.user!.userId);
      ApiResponse.success(res, result, 'MFA desactivado');
    } catch (error) {
      next(error);
    }
  }
}
