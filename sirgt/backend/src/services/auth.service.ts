import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { prisma } from '../config/database';
import { config } from '../config';
import { JwtPayload, Role } from '../types';
import { AppError, UnauthorizedError } from '../utils/errors';
import { RegisterInput, LoginInput } from '../validators/auth';

export class AuthService {
  async register(data: RegisterInput) {
    const existing = await prisma.usuario.findUnique({ where: { email: data.email } });
    if (existing) {
      throw new AppError('El correo electrónico ya está registrado');
    }

    const hashedPassword = await bcrypt.hash(data.password, 12);

    const user = await prisma.usuario.create({
      data: {
        email: data.email,
        password: hashedPassword,
        nombre: data.nombre,
        apellido: data.apellido,
        documento: data.documento,
        telefono: data.telefono,
        direccion: data.direccion,
        role: Role.CLIENTE,
      },
      select: {
        id: true,
        email: true,
        nombre: true,
        apellido: true,
        role: true,
        createdAt: true,
      },
    });

    const tokens = this.generateTokens(user.id, user.email, user.role as Role);

    return { user, ...tokens };
  }

  async login(data: LoginInput) {
    const user = await prisma.usuario.findUnique({ where: { email: data.email } });
    if (!user) {
      throw new UnauthorizedError('Credenciales inválidas');
    }

    if (!user.activo) {
      throw new UnauthorizedError('Cuenta desactivada');
    }

    const isValidPassword = await bcrypt.compare(data.password, user.password);
    if (!isValidPassword) {
      throw new UnauthorizedError('Credenciales inválidas');
    }

    const tokens = this.generateTokens(user.id, user.email, user.role as Role);

    return {
      user: {
        id: user.id,
        email: user.email,
        nombre: user.nombre,
        apellido: user.apellido,
        role: user.role,
      },
      ...tokens,
    };
  }

  async refreshToken(refreshToken: string) {
    try {
      const decoded = jwt.verify(refreshToken, config.jwt.refreshSecret) as JwtPayload;
      const user = await prisma.usuario.findUnique({ where: { id: decoded.userId } });

      if (!user || !user.activo) {
        throw new UnauthorizedError('Usuario no válido');
      }

      return this.generateTokens(user.id, user.email, user.role as Role);
    } catch {
      throw new UnauthorizedError('Refresh token inválido o expirado');
    }
  }

  async forgotPassword(email: string) {
    const user = await prisma.usuario.findUnique({ where: { email } });
    if (!user) return;

    const resetToken = crypto.randomBytes(32).toString('hex');
    const resetTokenHash = await bcrypt.hash(resetToken, 10);

    await prisma.usuario.update({
      where: { email },
      data: {
        resetPasswordToken: resetTokenHash,
        resetPasswordExpires: new Date(Date.now() + 3600000),
      },
    });

    return resetToken;
  }

  async resetPassword(token: string, newPassword: string) {
    const hashedPassword = await bcrypt.hash(newPassword, 12);

    const user = await prisma.usuario.findFirst({
      where: {
        resetPasswordExpires: { gt: new Date() },
      },
    });

    if (!user || !user.resetPasswordToken) {
      throw new AppError('Token inválido o expirado');
    }

    const isValid = await bcrypt.compare(token, user.resetPasswordToken);
    if (!isValid) {
      throw new AppError('Token inválido o expirado');
    }

    await prisma.usuario.update({
      where: { id: user.id },
      data: {
        password: hashedPassword,
        resetPasswordToken: null,
        resetPasswordExpires: null,
      },
    });
  }

  async getProfile(userId: string) {
    const user = await prisma.usuario.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        nombre: true,
        apellido: true,
        documento: true,
        telefono: true,
        direccion: true,
        role: true,
        activo: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!user) {
      throw new AppError('Usuario no encontrado', 404);
    }

    return user;
  }

  private generateTokens(userId: string, email: string, role: Role) {
    const payload: JwtPayload = { userId, email, role };

    const accessToken = jwt.sign(payload, config.jwt.secret, {
      expiresIn: config.jwt.expiresIn as any,
    });

    const refreshToken = jwt.sign(payload, config.jwt.refreshSecret, {
      expiresIn: config.jwt.refreshExpiresIn as any,
    });

    return { accessToken, refreshToken };
  }
}
