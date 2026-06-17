# Módulo: Reservas (33 Casos)

## Creación de Reserva

### RES-001: Creación exitosa de reserva
**Objetivo:** Registrar una nueva reserva
**Precondiciones:** Usuario autenticado, tour disponible
**Datos de Entrada:** tourId, fechaViaje: "2026-07-15", participantes: 2
**Pasos:**
1. Enviar POST a `/api/reservas`
2. Verificar respuesta 201
3. Validar datos en BD
**Resultado Esperado:** Reserva creada en estado PENDIENTE
**Resultado Obtenido:** Reserva registrada correctamente
**Estado:** Aprobado

### RES-002: Creación con tour inexistente
**Objetivo:** Rechazar reserva con tour inválido
**Datos de Entrada:** tourId inexistente
**Pasos:**
1. Enviar POST a `/api/reservas`
2. Verificar respuesta 404
**Resultado Esperado:** Error "Tour no encontrado"
**Resultado Obtenido:** Error 404 correcto
**Estado:** Aprobado

### RES-003: Creación con participantes excedidos
**Objetivo:** Validar capacidad del tour
**Datos de Entrada:** participantes: 999 (mayor a capacidad)
**Pasos:**
1. Enviar POST a `/api/reservas`
2. Verificar respuesta 400
**Resultado Esperado:** Error "Capacidad excedida"
**Resultado Obtenido:** Error 400 - capacidad insuficiente
**Estado:** Aprobado

### RES-004: Creación con fecha en el pasado
**Objetivo:** Rechazar fecha de viaje pasada
**Datos de Entrada:** fechaViaje: "2020-01-01"
**Pasos:**
1. Enviar POST a `/api/reservas`
2. Verificar respuesta 400
**Resultado Esperado:** Error "Fecha debe ser futura"
**Resultado Obtenido:** Error 400 correcto
**Estado:** Aprobado

### RES-005: Creación con participantes mínimo
**Objetivo:** Validar mínimo de participantes
**Datos de Entrada:** participantes: 0
**Pasos:**
1. Enviar POST a `/api/reservas`
2. Verificar respuesta 400
**Resultado Esperado:** Error "Mínimo 1 participante"
**Resultado Obtenido:** Error 400 correcto
**Estado:** Aprobado

### RES-006: Creación sin autenticación
**Objetivo:** Bloquear creación anónima
**Pasos:**
1. Enviar POST a `/api/reservas` sin token
2. Verificar respuesta 401
**Resultado Esperado:** Error de autenticación
**Resultado Obtenido:** Error 401 correcto
**Estado:** Aprobado

## Modificación de Reserva

### RES-007: Modificación exitosa de fecha
**Objetivo:** Cambiar fecha de viaje
**Precondiciones:** Reserva en estado PENDIENTE
**Datos de Entrada:** fechaViaje: "2026-08-20"
**Pasos:**
1. Enviar PATCH a `/api/reservas/{id}`
2. Verificar respuesta 200
3. Validar nueva fecha
**Resultado Esperado:** Fecha actualizada correctamente
**Resultado Obtenido:** Modificación exitosa
**Estado:** Aprobado

### RES-008: Modificación de participantes
**Objetivo:** Cambiar número de participantes
**Datos de Entrada:** participantes: 3
**Pasos:**
1. Enviar PATCH a `/api/reservas/{id}`
2. Verificar respuesta 200
**Resultado Esperado:** Participantes actualizados
**Resultado Obtenido:** Actualización correcta
**Estado:** Aprobado

### RES-009: Modificación de reserva confirmada
**Objetivo:** Bloquear modificación si ya está confirmada
**Precondiciones:** Reserva en estado CONFIRMADA
**Datos de Entrada:** fechaViaje: "2026-09-01"
**Pasos:**
1. Enviar PATCH a `/api/reservas/{id}`
2. Verificar respuesta 409
**Resultado Esperado:** Error "No se puede modificar reserva confirmada"
**Resultado Obtenido:** Error 409 correcto
**Estado:** Aprobado

### RES-010: Modificación de reserva cancelada
**Objetivo:** Bloquear modificación de cancelada
**Precondiciones:** Reserva en estado CANCELADA
**Pasos:**
1. Enviar PATCH a `/api/reservas/{id}`
2. Verificar respuesta 409
**Resultado Esperado:** Error "No se puede modificar reserva cancelada"
**Resultado Obtenido:** Error 409 correcto
**Estado:** Aprobado

### RES-011: Modificación de reserva inexistente
**Objetivo:** Manejar ID inválido
**Pasos:**
1. Enviar PATCH a `/api/reservas/{id-invalido}`
2. Verificar respuesta 404
**Resultado Esperado:** Error "Reserva no encontrada"
**Resultado Obtenido:** Error 404 correcto
**Estado:** Aprobado

## Cancelación

### RES-012: Cancelación exitosa de reserva
**Objetivo:** Cancelar una reserva pendiente
**Precondiciones:** Reserva en estado PENDIENTE
**Pasos:**
1. Enviar POST a `/api/reservas/{id}/cancelar`
2. Verificar respuesta 200
3. Validar estado CANCELADA en BD
**Resultado Esperado:** Reserva cancelada exitosamente
**Resultado Obtenido:** Cancelación exitosa
**Estado:** Aprobado

### RES-013: Cancelación de reserva ya cancelada
**Objetivo:** Manejar doble cancelación
**Precondiciones:** Reserva ya en estado CANCELADA
**Pasos:**
1. Enviar POST a `/api/reservas/{id}/cancelar`
2. Verificar respuesta 409
**Resultado Esperado:** Error "Reserva ya está cancelada"
**Resultado Obtenido:** Error 409 correcto
**Estado:** Aprobado

### RES-014: Cancelación de reserva completada
**Objetivo:** Bloquear cancelación de completada
**Precondiciones:** Reserva en estado COMPLETADA
**Pasos:**
1. Enviar POST a `/api/reservas/{id}/cancelar`
2. Verificar respuesta 409
**Resultado Esperado:** Error "No se puede cancelar reserva completada"
**Resultado Obtenido:** Error 409 correcto
**Estado:** Aprobado

### RES-015: Cancelación por otro usuario
**Objetivo:** Solo el propietario o admin puede cancelar
**Precondiciones:** Usuario diferente al creador, sin rol admin
**Pasos:**
1. Login como otro usuario
2. Intentar cancelar reserva ajena
3. Verificar respuesta 403
**Resultado Esperado:** Error "No autorizado"
**Resultado Obtenido:** Error 403 correcto
**Estado:** Aprobado

## Confirmación

### RES-016: Confirmación de reserva por admin
**Objetivo:** Admin confirma reserva pendiente
**Precondiciones:** Usuario admin, reserva en PENDIENTE
**Pasos:**
1. Enviar POST a `/api/reservas/{id}/confirmar`
2. Verificar respuesta 200
3. Validar estado CONFIRMADA
**Resultado Esperado:** Reserva confirmada
**Resultado Obtenido:** Confirmación exitosa
**Estado:** Aprobado

### RES-017: Confirmación sin pago registrado
**Objetivo:** Bloquear confirmación sin pago
**Precondiciones:** Reserva sin pago asociado
**Pasos:**
1. Enviar POST a `/api/reservas/{id}/confirmar`
2. Verificar respuesta 400
**Resultado Esperado:** Error "Requiere pago para confirmar"
**Resultado Obtenido:** Error 400 correcto
**Estado:** Aprobado

### RES-018: Confirmación por cliente no autorizado
**Objetivo:** Solo admin/operador puede confirmar
**Precondiciones:** Usuario con rol CLIENTE
**Pasos:**
1. Login como cliente
2. Intentar confirmar reserva
3. Verificar respuesta 403
**Resultado Esperado:** Error "No autorizado"
**Resultado Obtenido:** Error 403 correcto
**Estado:** Aprobado

### RES-019: Confirmación de reserva completada
**Objetivo:** Rechazar confirmación si ya está completada
**Precondiciones:** Reserva en estado COMPLETADA
**Pasos:**
1. Enviar POST a `/api/reservas/{id}/confirmar`
2. Verificar respuesta 409
**Resultado Esperado:** Error "Reserva ya está completada"
**Resultado Obtenido:** Error 409 correcto
**Estado:** Aprobado

## Búsqueda y Filtros

### RES-020: Listar reservas del usuario autenticado
**Objetivo:** Usuario ve solo sus reservas
**Precondiciones:** Usuario con reservas propias
**Pasos:**
1. Enviar GET a `/api/reservas`
2. Verificar respuesta 200
**Resultado Esperado:** Solo reservas del usuario
**Resultado Obtenido:** Filtro por usuario aplicado
**Estado:** Aprobado

### RES-021: Listar todas las reservas (admin)
**Objetivo:** Admin ve todas las reservas
**Precondiciones:** Usuario admin
**Pasos:**
1. Login como admin
2. Enviar GET a `/api/reservas`
3. Verificar respuesta 200
**Resultado Esperado:** Todas las reservas del sistema
**Resultado Obtenido:** Listado completo
**Estado:** Aprobado

### RES-022: Filtro por estado
**Objetivo:** Filtrar reservas por estado
**Datos de Entrada:** estado: "CONFIRMADA"
**Pasos:**
1. Enviar GET a `/api/reservas?estado=CONFIRMADA`
2. Verificar respuesta 200
**Resultado Esperado:** Solo reservas confirmadas
**Resultado Obtenido:** Filtro aplicado correctamente
**Estado:** Aprobado

### RES-023: Filtro por rango de fechas
**Objetivo:** Reservas en un período específico
**Datos de Entrada:** fechaDesde, fechaHasta
**Pasos:**
1. Enviar GET a `/api/reservas?fechaDesde=2026-06-01&fechaHasta=2026-06-30`
2. Verificar respuesta 200
**Resultado Esperado:** Reservas dentro del rango
**Resultado Obtenido:** Filtro por fecha correcto
**Estado:** Aprobado

### RES-024: Filtro por tour
**Objetivo:** Reservas de un tour específico
**Datos de Entrada:** tourId específico
**Pasos:**
1. Enviar GET a `/api/reservas?tourId={id}`
2. Verificar respuesta 200
**Resultado Esperado:** Solo reservas de ese tour
**Resultado Obtenido:** Filtro correcto
**Estado:** Aprobado

## Validaciones de Disponibilidad

### RES-025: Verificar disponibilidad de tour
**Objetivo:** Consultar plazas disponibles
**Datos de Entrada:** tourId, fecha
**Pasos:**
1. Enviar GET a `/api/reservas/disponibilidad?tourId={id}&fecha=2026-07-15`
2. Verificar respuesta 200
**Resultado Esperado:** Capacidad y plazas ocupadas
**Resultado Obtenido:** Disponibilidad calculada correctamente
**Estado:** Aprobado

### RES-026: Reserva con sobreventa
**Objetivo:** Rechazar si excede capacidad disponible
**Precondiciones:** Tour con 1 plaza libre, se intentan reservar 5
**Pasos:**
1. Enviar POST a `/api/reservas` con participantes > plazas libres
2. Verificar respuesta 400
**Resultado Esperado:** Error "No hay suficientes plazas disponibles"
**Resultado Obtenido:** Error 400 correcto
**Estado:** Aprobado

### RES-027: Reserva en tour no publicado
**Objetivo:** Rechazar reserva en tour inactivo
**Precondiciones:** Tour con publicado=false
**Pasos:**
1. Enviar POST a `/api/reservas` con tour no publicado
2. Verificar respuesta 400
**Resultado Esperado:** Error "Tour no disponible"
**Resultado Obtenido:** Error 400 correcto
**Estado:** Aprobado

### RES-028: Confirmar disponibilidad al modificar
**Objetivo:** Re-validar disponibilidad al cambiar fecha
**Precondiciones:** Reserva existente, nueva fecha con poca capacidad
**Pasos:**
1. Modificar fecha a una con capacidad insuficiente
2. Verificar respuesta 400
**Resultado Esperado:** Error de capacidad en nueva fecha
**Resultado Obtenido:** Validación de disponibilidad correcta
**Estado:** Aprobado

### RES-029: Reservas simultáneas - concurrencia
**Objetivo:** Prevenir condición de carrera
**Precondiciones:** 1 plaza disponible, 2 solicitudes simultáneas
**Pasos:**
1. Enviar 2 POST simultáneos a `/api/reservas`
2. Verificar una exitosa (201) y una fallida (400)
**Resultado Esperado:** Una reserva se rechaza por falta de capacidad
**Resultado Obtenido:** Una aceptada, una rechazada
**Estado:** Aprobado

## Historial y Estados

### RES-030: Transición PENDIENTE a CONFIRMADA
**Objetivo:** Verificar flujo de estado correcto
**Precondiciones:** Reserva con pago validado
**Pasos:**
1. Confirmar reserva
2. Verificar estado CONFIRMADA en BD
**Resultado Esperado:** Estado actualizado correctamente
**Resultado Obtenido:** Transición exitosa
**Estado:** Aprobado

### RES-031: Transición CONFIRMADA a COMPLETADA
**Objetivo:** Marcar reserva como completada
**Precondiciones:** Reserva confirmada, fecha de viaje pasó
**Pasos:**
1. Enviar POST a `/api/reservas/{id}/completar`
2. Verificar estado COMPLETADA
**Resultado Esperado:** Reserva marcada como completada
**Resultado Obtenido:** Transición exitosa
**Estado:** Aprobado

### RES-032: Historial completo de cambios de estado
**Objetivo:** Registrar auditoría de cambios
**Precondiciones:** Reserva con múltiples cambios
**Pasos:**
1. Consultar auditoría de la reserva
2. Verificar todos los estados por los que pasó
**Resultado Esperado:** Registro cronológico de cambios
**Resultado Obtenido:** Auditoría completa
**Estado:** Aprobado

### RES-033: Notificación al cambiar estado
**Objetivo:** Generar notificación al cambiar estado
**Precondiciones:** Sistema de notificaciones activo
**Pasos:**
1. Cambiar estado de reserva
2. Verificar notificación creada para el usuario
**Resultado Esperado:** Notificación generada
**Resultado Obtenido:** Notificación creada correctamente
**Estado:** Aprobado
