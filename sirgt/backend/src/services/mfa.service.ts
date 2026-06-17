import speakeasy from 'speakeasy';
import { prisma } from '../config/database';
import { config } from '../config';
import { AppError } from '../utils/errors';

export class MfaService {
  async generateSecret(userId: string, email: string) {
    const secret = speakeasy.generateSecret({
      name: `${config.mfa.issuer}:${email}`,
      issuer: config.mfa.issuer,
    });

    await prisma.usuario.update({
      where: { id: userId },
      data: { mfaSecret: secret.base32 },
    });

    return {
      secret: secret.base32,
      otpauth: secret.otpauth_url,
    };
  }

  async verifyAndEnable(userId: string, token: string) {
    const user = await prisma.usuario.findUnique({ where: { id: userId } });
    if (!user || !user.mfaSecret) {
      throw new AppError('MFA no configurado. Genera un secreto primero.');
    }

    const isValid = speakeasy.totp.verify({
      secret: user.mfaSecret,
      encoding: 'base32',
      token,
      window: 1,
    });

    if (!isValid) {
      throw new AppError('Código MFA inválido');
    }

    await prisma.usuario.update({
      where: { id: userId },
      data: { mfaEnabled: true },
    });

    return { message: 'MFA activado exitosamente' };
  }

  async verifyToken(userId: string, token: string) {
    const user = await prisma.usuario.findUnique({ where: { id: userId } });
    if (!user || !user.mfaSecret || !user.mfaEnabled) {
      throw new AppError('MFA no está habilitado');
    }

    const isValid = speakeasy.totp.verify({
      secret: user.mfaSecret,
      encoding: 'base32',
      token,
      window: 1,
    });

    if (!isValid) {
      throw new AppError('Código MFA inválido');
    }

    return true;
  }

  async disable(userId: string) {
    await prisma.usuario.update({
      where: { id: userId },
      data: { mfaEnabled: false, mfaSecret: null },
    });

    return { message: 'MFA desactivado exitosamente' };
  }
}
