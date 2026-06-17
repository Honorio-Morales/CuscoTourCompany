import nodemailer from 'nodemailer';
import { prisma } from '../config/database';
import { config } from '../config';
import { NotFoundError } from '../utils/errors';

export class NotificationsService {
  private transporter: nodemailer.Transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: config.smtp.host,
      port: config.smtp.port,
      secure: config.smtp.port === 465,
      auth: {
        user: config.smtp.user,
        pass: config.smtp.pass,
      },
    });
  }

  async createNotification(usuarioId: string, titulo: string, mensaje: string, tipo?: string) {
    return prisma.notificacion.create({
      data: { usuarioId, titulo, mensaje, tipo },
    });
  }

  async findAllByUser(userId: string, page = 1, limit = 20) {
    const skip = (page - 1) * limit;
    const [notifications, total, unread] = await Promise.all([
      prisma.notificacion.findMany({
        where: { usuarioId: userId },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.notificacion.count({ where: { usuarioId: userId } }),
      prisma.notificacion.count({ where: { usuarioId: userId, leido: false } }),
    ]);
    return { notifications, total, unread, page, limit };
  }

  async markAsRead(id: string, userId: string) {
    const notification = await prisma.notificacion.findFirst({
      where: { id, usuarioId: userId },
    });
    if (!notification) throw new NotFoundError('Notificación');

    return prisma.notificacion.update({
      where: { id },
      data: { leido: true },
    });
  }

  async markAllAsRead(userId: string) {
    await prisma.notificacion.updateMany({
      where: { usuarioId: userId, leido: false },
      data: { leido: true },
    });
  }

  async sendEmail(to: string, subject: string, html: string) {
    if (!config.smtp.user || !config.smtp.pass) {
      console.log('SMTP no configurado. Email no enviado.');
      return { message: 'SMTP no configurado' };
    }

    await this.transporter.sendMail({
      from: config.smtp.from,
      to,
      subject,
      html,
    });

    return { message: 'Email enviado exitosamente' };
  }

  async sendReservationConfirmation(email: string, nombre: string, tourTitulo: string, fechaViaje: Date) {
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: #2563EB; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
          <h1>SIRGT - Reserva Confirmada</h1>
        </div>
        <div style="padding: 20px; border: 1px solid #E2E8F0; border-top: none; border-radius: 0 0 8px 8px;">
          <p>Hola <strong>${nombre}</strong>,</p>
          <p>Tu reserva para el tour <strong>${tourTitulo}</strong> ha sido confirmada.</p>
          <p><strong>Fecha de viaje:</strong> ${fechaViaje.toLocaleDateString()}</p>
          <p>Gracias por confiar en SIRGT.</p>
        </div>
      </div>
    `;

    return this.sendEmail(email, 'Reserva Confirmada - SIRGT', html);
  }

  async sendTicketNotification(email: string, nombre: string, asunto: string, estado: string) {
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: #0EA5E9; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
          <h1>SIRGT - Actualización de Ticket</h1>
        </div>
        <div style="padding: 20px; border: 1px solid #E2E8F0; border-top: none; border-radius: 0 0 8px 8px;">
          <p>Hola <strong>${nombre}</strong>,</p>
          <p>Tu ticket <strong>${asunto}</strong> ha sido actualizado a: <strong>${estado}</strong>.</p>
          <p>Puedes revisar los detalles en tu panel de usuario.</p>
        </div>
      </div>
    `;

    return this.sendEmail(email, 'Actualización de Ticket - SIRGT', html);
  }
}
