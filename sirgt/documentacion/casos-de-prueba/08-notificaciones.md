# Módulo: Notificaciones (32 Casos)

## Notificaciones de Reserva

### NOT-001: Notificación al crear reserva
**Objetivo:** Enviar notificación cuando se registra una reserva
**Precondiciones:** Usuario autenticado, sistema de notificaciones activo
**Pasos:**
1. Crear una reserva exitosamente
2. Verificar notificación creada para el usuario
3. Validar contenido: título y mensaje
**Resultado Esperado:** Notificación con "Reserva creada" generada
**Resultado Obtenido:** Notificación creada correctamente
**Estado:** Aprobado

### NOT-002: Notificación al confirmar reserva
**Objetivo:** Alertar al usuario que su reserva fue confirmada
**Precondiciones:** Reserva pendiente
**Pasos:**
1. Confirmar reserva como admin
2. Verificar notificación al usuario propietario
**Resultado Esperado:** Notificación "Reserva confirmada" enviada
**Resultado Obtenido:** Notificación generada
**Estado:** Aprobado

### NOT-003: Notificación al cancelar reserva
**Objetivo:** Informar cancelación al usuario
**Pasos:**
1. Cancelar reserva
2. Verificar notificación de cancelación
**Resultado Esperado:** Notificación "Reserva cancelada" enviada
**Resultado Obtenido:** Notificación generada
**Estado:** Aprobado

### NOT-004: Notificación al modificar reserva
**Objetivo:** Informar cambios en la reserva
**Datos de Entrada:** cambio de fecha
**Pasos:**
1. Modificar fecha de reserva
2. Verificar notificación
**Resultado Esperado:** Notificación "Reserva modificada" enviada
**Resultado Obtenido:** Notificación generada
**Estado:** Aprobado

### NOT-005: Notificación recordatorio de viaje
**Objetivo:** Recordatorio automático 24h antes
**Precondiciones:** Reserva confirmada con fecha próxima
**Pasos:**
1. Ejecutar tarea programada de recordatorios
2. Verificar notificaciones generadas
**Resultado Esperado:** Recordatorio enviado al usuario
**Resultado Obtenido:** Recordatorio generado
**Estado:** Aprobado

## Notificaciones de Pago

### NOT-006: Notificación al registrar pago
**Objetivo:** Confirmar recepción de pago
**Pasos:**
1. Registrar un pago
2. Verificar notificación al usuario
**Resultado Esperado:** Notificación "Pago registrado" enviada
**Resultado Obtenido:** Notificación generada
**Estado:** Aprobado

### NOT-007: Notificación al validar pago
**Objetivo:** Informar que el pago fue aceptado
**Pasos:**
1. Validar pago como admin
2. Verificar notificación al usuario
**Resultado Esperado:** Notificación "Pago validado" enviada
**Resultado Obtenido:** Notificación generada
**Estado:** Aprobado

### NOT-008: Notificación al rechazar pago
**Objetivo:** Informar motivo de rechazo
**Datos de Entrada:** observaciones: "Comprobante ilegible"
**Pasos:**
1. Rechazar pago con observaciones
2. Verificar notificación con el motivo
**Resultado Esperado:** Notificación "Pago rechazado" con observaciones
**Resultado Obtenido:** Notificación con motivo incluido
**Estado:** Aprobado

### NOT-009: Notificación al reembolsar pago
**Objetivo:** Informar devolución
**Pasos:**
1. Reembolsar pago
2. Verificar notificación
**Resultado Esperado:** Notificación "Reembolso procesado" enviada
**Resultado Obtenido:** Notificación generada
**Estado:** Aprobado

### NOT-010: Notificación de pago pendiente
**Objetivo:** Recordatorio de pago no realizado
**Precondiciones:** Reserva con pago pendiente > 24h
**Pasos:**
1. Ejecutar tarea de recordatorios de pago
2. Verificar notificación generada
**Resultado Esperado:** Recordatorio de pago pendiente enviado
**Resultado Obtenido:** Notificación generada
**Estado:** Aprobado

## Notificaciones de Ticket

### NOT-011: Notificación al crear ticket
**Objetivo:** Confirmar recepción del ticket
**Pasos:**
1. Crear un ticket de soporte
2. Verificar notificación al creador
**Resultado Esperado:** Notificación "Ticket creado" enviada
**Resultado Obtenido:** Notificación generada
**Estado:** Aprobado

### NOT-012: Notificación al asignar ticket
**Objetivo:** Alertar al operador asignado
**Precondiciones:** Ticket sin asignar
**Pasos:**
1. Asignar ticket a operador
2. Verificar notificación al operador
**Resultado Esperado:** Notificación "Ticket asignado" al operador
**Resultado Obtenido:** Notificación generada
**Estado:** Aprobado

### NOT-013: Notificación al resolver ticket
**Objetivo:** Informar al creador que fue resuelto
**Pasos:**
1. Resolver ticket
2. Verificar notificación al usuario creador
**Resultado Esperado:** Notificación "Ticket resuelto" enviada
**Resultado Obtenido:** Notificación generada
**Estado:** Aprobado

### NOT-014: Notificación al comentar ticket
**Objetivo:** Alertar sobre nuevos comentarios
**Precondiciones:** Ticket con participantes
**Pasos:**
1. Agregar comentario al ticket
2. Verificar notificaciones a los participantes
**Resultado Esperado:** Notificación "Nuevo comentario" a los involucrados
**Resultado Obtenido:** Notificación generada
**Estado:** Aprobado

## Marcado Leído/No Leído

### NOT-015: Marcar notificación como leída
**Objetivo:** Actualizar estado individual
**Precondiciones:** Notificación no leída
**Pasos:**
1. Enviar PATCH a `/api/notificaciones/{id}/leer`
2. Verificar respuesta 200
3. Validar leido=true en BD
**Resultado Esperado:** Notificación marcada como leída
**Resultado Obtenido:** Actualización exitosa
**Estado:** Aprobado

### NOT-016: Marcar todas como leídas
**Objetivo:** Marcar lote completo como leído
**Precondiciones:** Múltiples notificaciones no leídas
**Pasos:**
1. Enviar POST a `/api/notificaciones/leer-todas`
2. Verificar respuesta 200
3. Validar todas como leídas
**Resultado Esperado:** Todas las notificaciones del usuario leídas
**Resultado Obtenido:** Marcado masivo exitoso
**Estado:** Aprobado

### NOT-017: Contar notificaciones no leídas
**Objetivo:** Obtener badge count
**Pasos:**
1. Enviar GET a `/api/notificaciones/no-leidas/contar`
2. Verificar respuesta 200
**Resultado Esperado:** Número de notificaciones no leídas
**Resultado Obtenido:** Conteo correcto
**Estado:** Aprobado

### NOT-018: Listar no leídas primero
**Objetivo:** Ordenar por estado de lectura
**Pasos:**
1. Enviar GET a `/api/notificaciones?orden=no-leidas`
2. Verificar respuesta 200
**Resultado Esperado:** No leídas al inicio de la lista
**Resultado Obtenido:** Orden correcto
**Estado:** Aprobado

## Preferencias

### NOT-019: Obtener preferencias de notificación
**Objetivo:** Ver configuración actual del usuario
**Pasos:**
1. Enviar GET a `/api/notificaciones/preferencias`
2. Verificar respuesta 200
3. Validar estructura
**Resultado Esperado:** Preferencias del usuario (canales, tipos)
**Resultado Obtenido:** Preferencias devueltas
**Estado:** Aprobado

### NOT-020: Actualizar preferencias - desactivar email
**Objetivo:** Usuario desactiva notificaciones por email
**Datos de Entrada:** email: false
**Pasos:**
1. Enviar PATCH a `/api/notificaciones/preferencias`
2. Verificar respuesta 200
3. Validar preferencia guardada
**Resultado Esperado:** Email desactivado, solo notificaciones in-app
**Resultado Obtenido:** Preferencia actualizada
**Estado:** Aprobado

### NOT-021: Desactivar todas las notificaciones
**Objetivo:** Modo "no molestar"
**Datos de Entrada:** todas: false
**Pasos:**
1. Desactivar todas las notificaciones
2. Verificar que no se generan nuevas
**Resultado Esperado:** Notificaciones desactivadas globalmente
**Resultado Obtenido:** Sin notificaciones generadas
**Estado:** Aprobado

### NOT-022: Preferencias por tipo de notificación
**Objetivo:** Seleccionar qué eventos notificar
**Datos de Entrada:** tipos: {reserva: true, pago: true, ticket: false}
**Pasos:**
1. Configurar preferencias por tipo
2. Crear evento de tipo desactivado
3. Verificar que no se genera notificación
**Resultado Esperado:** Solo notifica tipos activados
**Resultado Obtenido:** Filtro por tipo funcional
**Estado:** Aprobado

### NOT-023: Preferencias por defecto para nuevo usuario
**Objetivo:** Verificar defaults al registrarse
**Pasos:**
1. Registrar nuevo usuario
2. Consultar preferencias por defecto
**Resultado Esperado:** Todas las notificaciones activadas por defecto
**Resultado Obtenido:** Defaults correctos
**Estado:** Aprobado

## Historial

### NOT-024: Listar notificaciones del usuario
**Objetivo:** Obtener historial paginado
**Pasos:**
1. Enviar GET a `/api/notificaciones`
2. Verificar respuesta 200
3. Validar paginación
**Resultado Esperado:** Lista paginada de notificaciones
**Resultado Obtenido:** Historial correcto
**Estado:** Aprobado

### NOT-025: Filtrar notificaciones por tipo
**Objetivo:** Filtrar por categoría
**Datos de Entrada:** tipo: "reserva"
**Pasos:**
1. Enviar GET a `/api/notificaciones?tipo=reserva`
2. Verificar respuesta 200
**Resultado Esperado:** Solo notificaciones de reservas
**Resultado Obtenido:** Filtro correcto
**Estado:** Aprobado

### NOT-026: Filtrar por rango de fechas
**Objetivo:** Notificaciones en período
**Datos de Entrada:** fechaDesde, fechaHasta
**Pasos:**
1. Enviar GET a `/api/notificaciones?fechaDesde=2026-06-01&fechaHasta=2026-06-30`
2. Verificar respuesta 200
**Resultado Esperado:** Notificaciones del mes
**Resultado Obtenido:** Filtro correcto
**Estado:** Aprobado

### NOT-027: Eliminar notificación individual
**Objetivo:** Usuario elimina una notificación
**Precondiciones:** Notificación existente
**Pasos:**
1. Enviar DELETE a `/api/notificaciones/{id}`
2. Verificar respuesta 200
3. Validar eliminación en BD
**Resultado Esperado:** Notificación eliminada
**Resultado Obtenido:** Eliminación exitosa
**Estado:** Aprobado

### NOT-028: Eliminar todas las notificaciones
**Objetivo:** Limpiar historial completo
**Pasos:**
1. Enviar DELETE a `/api/notificaciones`
2. Verificar respuesta 200
3. Validar historial vacío
**Resultado Esperado:** Todas las notificaciones eliminadas
**Resultado Obtenido:** Limpieza exitosa
**Estado:** Aprobado

## Canales de Notificación

### NOT-029: Notificación en la aplicación (in-app)
**Objetivo:** Notificación visible en el sistema
**Pasos:**
1. Generar evento notificable
2. Consultar API de notificaciones
3. Validar registro creado
**Resultado Esperado:** Notificación persistida en BD
**Resultado Obtenido:** Notificación in-app creada
**Estado:** Aprobado

### NOT-030: Envío de email notificación
**Objetivo:** Enviar correo electrónico
**Precondiciones:** SMTP configurado, email válido
**Pasos:**
1. Generar evento con canal email activo
2. Verificar envío de email
3. Validar entrega
**Resultado Esperado:** Email enviado al usuario
**Resultado Obtenido:** Email entregado
**Estado:** Aprobado

### NOT-031: Envío de email con SMTP fallido
**Objetivo:** Manejar error de envío sin bloquear
**Precondiciones:** SMTP no disponible
**Pasos:**
1. Generar evento notificable
2. Verificar que la notificación in-app se crea igual
3. Validar log de error de email
**Resultado Esperado:** Notificación in-app creada, error de email logueado
**Resultado Obtenido:** Fallo graceful, no bloquea operación
**Estado:** Aprobado

### NOT-032: Notificación push (WebSocket)
**Objetivo:** Notificación en tiempo real
**Precondiciones:** Conexión WebSocket activa
**Pasos:**
1. Generar evento notificable
2. Verificar mensaje push recibido por WebSocket
3. Validar payload
**Resultado Esperado:** Mensaje push recibido en tiempo real
**Resultado Obtenido:** WebSocket push funcional
**Estado:** Aprobado
