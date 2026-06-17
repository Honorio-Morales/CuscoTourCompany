-- SIRGT - Database Initialization Script
-- PostgreSQL

CREATE DATABASE sirgt;

\c sirgt;

-- Roles enum
CREATE TYPE "Role" AS ENUM ('CLIENTE', 'OPERADOR', 'ADMINISTRADOR');
CREATE TYPE "ReservationStatus" AS ENUM ('PENDIENTE', 'CONFIRMADA', 'CANCELADA', 'COMPLETADA');
CREATE TYPE "PaymentStatus" AS ENUM ('PENDIENTE', 'VALIDADO', 'RECHAZADO', 'REEMBOLSADO');
CREATE TYPE "TicketStatus" AS ENUM ('ABIERTO', 'ASIGNADO', 'RESUELTO', 'CERRADO');
CREATE TYPE "TicketPriority" AS ENUM ('BAJA', 'MEDIA', 'ALTA', 'CRITICA');

-- Tables
CREATE TABLE "usuarios" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "email" VARCHAR(255) UNIQUE NOT NULL,
  "password" VARCHAR(255) NOT NULL,
  "nombre" VARCHAR(100) NOT NULL,
  "apellido" VARCHAR(100) NOT NULL,
  "documento" VARCHAR(20) NOT NULL,
  "telefono" VARCHAR(20) NOT NULL,
  "direccion" TEXT,
  "role" "Role" NOT NULL DEFAULT 'CLIENTE',
  "activo" BOOLEAN NOT NULL DEFAULT true,
  "mfa_enabled" BOOLEAN NOT NULL DEFAULT false,
  "mfa_secret" VARCHAR(255),
  "reset_password_token" VARCHAR(255),
  "reset_password_expires" TIMESTAMP,
  "created_at" TIMESTAMP NOT NULL DEFAULT NOW(),
  "updated_at" TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE "clientes" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "nombre" VARCHAR(100) NOT NULL,
  "apellido" VARCHAR(100) NOT NULL,
  "email" VARCHAR(255) NOT NULL,
  "telefono" VARCHAR(20) NOT NULL,
  "documento" VARCHAR(20) NOT NULL,
  "direccion" TEXT,
  "usuario_id" UUID UNIQUE REFERENCES "usuarios"("id"),
  "created_at" TIMESTAMP NOT NULL DEFAULT NOW(),
  "updated_at" TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE "tours" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "titulo" VARCHAR(200) NOT NULL,
  "descripcion" TEXT NOT NULL,
  "duracion" VARCHAR(100) NOT NULL,
  "precio" FLOAT NOT NULL,
  "capacidad" INTEGER NOT NULL,
  "incluye" TEXT[] NOT NULL DEFAULT '{}',
  "no_incluye" TEXT[] NOT NULL DEFAULT '{}',
  "imagen" VARCHAR(500),
  "destino" VARCHAR(200) NOT NULL,
  "categoria" VARCHAR(100),
  "publicado" BOOLEAN NOT NULL DEFAULT false,
  "created_at" TIMESTAMP NOT NULL DEFAULT NOW(),
  "updated_at" TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE "reservas" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "tour_id" UUID NOT NULL REFERENCES "tours"("id"),
  "usuario_id" UUID NOT NULL REFERENCES "usuarios"("id"),
  "cliente_id" UUID REFERENCES "clientes"("id"),
  "fecha_viaje" TIMESTAMP NOT NULL,
  "participantes" INTEGER NOT NULL,
  "monto_total" FLOAT NOT NULL,
  "notas" TEXT,
  "estado" "ReservationStatus" NOT NULL DEFAULT 'PENDIENTE',
  "created_at" TIMESTAMP NOT NULL DEFAULT NOW(),
  "updated_at" TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE "pagos" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "reserva_id" UUID NOT NULL REFERENCES "reservas"("id"),
  "monto" FLOAT NOT NULL,
  "metodo_pago" VARCHAR(100) NOT NULL,
  "referencia" VARCHAR(200),
  "comprobante" VARCHAR(500),
  "estado" "PaymentStatus" NOT NULL DEFAULT 'PENDIENTE',
  "observaciones" TEXT,
  "created_at" TIMESTAMP NOT NULL DEFAULT NOW(),
  "updated_at" TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE "tickets" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "asunto" VARCHAR(200) NOT NULL,
  "descripcion" TEXT NOT NULL,
  "prioridad" "TicketPriority" NOT NULL DEFAULT 'MEDIA',
  "estado" "TicketStatus" NOT NULL DEFAULT 'ABIERTO',
  "usuario_id" UUID NOT NULL REFERENCES "usuarios"("id"),
  "asignado_a_id" UUID REFERENCES "usuarios"("id"),
  "created_at" TIMESTAMP NOT NULL DEFAULT NOW(),
  "updated_at" TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE "comentarios_ticket" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "ticket_id" UUID NOT NULL REFERENCES "tickets"("id"),
  "usuario_id" UUID NOT NULL REFERENCES "usuarios"("id"),
  "contenido" TEXT NOT NULL,
  "created_at" TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE "notificaciones" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "usuario_id" UUID NOT NULL REFERENCES "usuarios"("id"),
  "titulo" VARCHAR(200) NOT NULL,
  "mensaje" TEXT NOT NULL,
  "leido" BOOLEAN NOT NULL DEFAULT false,
  "tipo" VARCHAR(50),
  "created_at" TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX "idx_reservas_usuario" ON "reservas"("usuario_id");
CREATE INDEX "idx_reservas_tour" ON "reservas"("tour_id");
CREATE INDEX "idx_reservas_estado" ON "reservas"("estado");
CREATE INDEX "idx_pagos_reserva" ON "pagos"("reserva_id");
CREATE INDEX "idx_tickets_usuario" ON "tickets"("usuario_id");
CREATE INDEX "idx_tickets_asignado" ON "tickets"("asignado_a_id");
CREATE INDEX "idx_notificaciones_usuario" ON "notificaciones"("usuario_id");

-- Seed admin user (password: Admin123456)
INSERT INTO "usuarios" ("email", "password", "nombre", "apellido", "documento", "telefono", "role")
VALUES (
  'admin@sirgt.com',
  '$2a$12$LJ3m4ys3Lg3YOCwKJ6kFkO5X5G5d5h5B5j5K5l5M5n5B5v5C5x5D5',
  'Admin',
  'SIRGT',
  '00000000',
  '999999999',
  'ADMINISTRADOR'
);
