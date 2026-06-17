# Módulo: Mesa de Ayuda (32 Casos)

## Creación de Ticket

### TKT-001: Creación exitosa de ticket
**Objetivo:** Registrar un nuevo ticket de soporte
**Precondiciones:** Usuario autenticado
**Datos de Entrada:** asunto: "Problema con mi reserva", descripcion: "No puedo ver mi reserva en el sistema", prioridad: "MEDIA"
**Pasos:**
1. Enviar POST a `/api/tickets`
2. Verificar respuesta 201
3. Validar ticket en BD
**Resultado Esperado:** Ticket creado en estado ABIERTO
**Resultado Obtenido:** Ticket registrado correctamente
**Estado:** Aprobado

### TKT-002: Creación con asunto vacío
**Objetivo:** Validar campo asunto requerido
**Datos de Entrada:** asunto: ""
**Pasos:**
1. Enviar POST a `/api/tickets`
2. Verificar respuesta 400
**Resultado Esperado:** Error "Asunto es requerido"
**Resultado Obtenido:** Error 400 correcto
**Estado:** Aprobado

### TKT-003: Creación con prioridad inválida
**Objetivo:** Validar valor de prioridad
**Datos de Entrada:** prioridad: "URGENTISIMA"
**Pasos:**
1. Enviar POST a `/api/tickets`
2. Verificar respuesta 400
**Resultado Esperado:** Error "Prioridad no válida"
**Resultado Obtenido:** Error 400 correcto
**Estado:** Aprobado

### TKT-004: Creación con descripción muy larga
**Objetivo:** Validar longitud máxima
**Datos de Entrada:** descripcion: string de 5000 caracteres
**Pasos:**
1. Enviar POST a `/api/tickets`
2. Verificar respuesta 400
**Resultado Esperado:** Error "Descripción muy larga"
**Resultado Obtenido:** Error 400 correcto
**Estado:** Aprobado

### TKT-005: Creación de ticket por usuario no autenticado
**Objetivo:** Bloquear creación anónima
**Pasos:**
1. Enviar POST a `/api/tickets` sin token
2. Verificar respuesta 401
**Resultado Esperado:** Error de autenticación
**Resultado Obtenido:** Error 401 correcto
**Estado:** Aprobado

## Asignación de Ticket

### TKT-006: Asignación exitosa a operador
**Objetivo:** Admin asigna ticket a operador
**Precondiciones:** Ticket en estado ABIERTO, usuario operador existente
**Datos de Entrada:** asignadoAId: "{id-operador}"
**Pasos:**
1. Login como admin
2. Enviar PATCH a `/api/tickets/{id}/asignar`
3. Verificar respuesta 200
4. Validar ticket en estado ASIGNADO
**Resultado Esperado:** Ticket asignado al operador
**Resultado Obtenido:** Asignación exitosa
**Estado:** Aprobado

### TKT-007: Asignación a usuario inexistente
**Objetivo:** Validar existencia del operador
**Datos de Entrada:** asignadoAId inexistente
**Pasos:**
1. Enviar PATCH a `/api/tickets/{id}/asignar`
2. Verificar respuesta 404
**Resultado Esperado:** Error "Usuario no encontrado"
**Resultado Obtenido:** Error 404 correcto
**Estado:** Aprobado

### TKT-008: Asignación sin permisos
**Objetivo:** Solo admin puede asignar
**Precondiciones:** Usuario cliente autenticado
**Pasos:**
1. Login como cliente
2. Intentar asignar ticket
3. Verificar respuesta 403
**Resultado Esperado:** Error "No autorizado"
**Resultado Obtenido:** Error 403 correcto
**Estado:** Aprobado

### TKT-009: Reasignación a otro operador
**Objetivo:** Cambiar operador asignado
**Precondiciones:** Ticket ya asignado
**Pasos:**
1. Reasignar a otro operador
2. Verificar respuesta 200
3. Validar nuevo asignado
**Resultado Esperado:** Ticket reasignado correctamente
**Resultado Obtenido:** Reasignación exitosa
**Estado:** Aprobado

## Seguimiento

### TKT-010: Ver detalle de ticket
**Objetivo:** Obtener información completa del ticket
**Precondiciones:** Ticket existente
**Pasos:**
1. Enviar GET a `/api/tickets/{id}`
2. Verificar respuesta 200
3. Validar estructura: asunto, descripcion, estado, prioridad, fechas
**Resultado Esperado:** Todos los campos del ticket
**Resultado Obtenido:** Detalle completo
**Estado:** Aprobado

### TKT-011: Listar tickets del usuario
**Objetivo:** Usuario ve solo sus tickets
**Precondiciones:** Usuario con tickets propios
**Pasos:**
1. Enviar GET a `/api/tickets`
2. Verificar respuesta 200
**Resultado Esperado:** Solo tickets del usuario autenticado
**Resultado Obtenido:** Filtro por usuario correcto
**Estado:** Aprobado

### TKT-012: Listar todos los tickets (admin)
**Objetivo:** Admin ve todos los tickets
**Precondiciones:** Usuario admin
**Pasos:**
1. Login como admin
2. Enviar GET a `/api/tickets`
3. Verificar respuesta 200
**Resultado Esperado:** Todos los tickets del sistema
**Resultado Obtenido:** Listado completo
**Estado:** Aprobado

### TKT-013: Filtro por estado
**Objetivo:** Tickets en estado específico
**Datos de Entrada:** estado: "ABIERTO"
**Pasos:**
1. Enviar GET a `/api/tickets?estado=ABIERTO`
2. Verificar respuesta 200
**Resultado Esperado:** Solo tickets abiertos
**Resultado Obtenido:** Filtro correcto
**Estado:** Aprobado

### TKT-014: Filtro por prioridad
**Objetivo:** Tickets por nivel de prioridad
**Datos de Entrada:** prioridad: "ALTA"
**Pasos:**
1. Enviar GET a `/api/tickets?prioridad=ALTA`
2. Verificar respuesta 200
**Resultado Esperado:** Solo tickets de alta prioridad
**Resultado Obtenido:** Filtro correcto
**Estado:** Aprobado

## Comentarios

### TKT-015: Agregar comentario a ticket
**Objetivo:** Añadir comentario en el hilo
**Precondiciones:** Ticket existente, usuario autenticado
**Datos de Entrada:** contenido: "Ya revisé el problema, lo estoy solucionando"
**Pasos:**
1. Enviar POST a `/api/tickets/{id}/comentarios`
2. Verificar respuesta 201
3. Validar comentario en BD
**Resultado Esperado:** Comentario agregado al ticket
**Resultado Obtenido:** Comentario registrado
**Estado:** Aprobado

### TKT-016: Comentario con contenido vacío
**Objetivo:** Validar contenido requerido
**Datos de Entrada:** contenido: ""
**Pasos:**
1. Enviar POST a `/api/tickets/{id}/comentarios`
2. Verificar respuesta 400
**Resultado Esperado:** Error "El comentario no puede estar vacío"
**Resultado Obtenido:** Error 400 correcto
**Estado:** Aprobado

### TKT-017: Listar comentarios de ticket
**Objetivo:** Obtener historial de comentarios
**Precondiciones:** Ticket con comentarios
**Pasos:**
1. Enviar GET a `/api/tickets/{id}/comentarios`
2. Verificar respuesta 200
3. Validar orden cronológico
**Resultado Esperado:** Lista de comentarios ordenados por fecha
**Resultado Obtenido:** Historial correcto
**Estado:** Aprobado

### TKT-018: Comentario en ticket cerrado
**Objetivo:** Permitir comentario incluso en cerrados
**Precondiciones:** Ticket en estado CERRADO
**Pasos:**
1. Enviar POST a `/api/tickets/{id}/comentarios`
2. Verificar respuesta 201
**Resultado Esperado:** Comentario agregado (reactivación)
**Resultado Obtenido:** Comentario permitido
**Estado:** Aprobado

## Prioridades

### TKT-019: Ticket con prioridad CRITICA
**Objetivo:** Crear ticket de criticidad máxima
**Datos de Entrada:** prioridad: "CRITICA"
**Pasos:**
1. Enviar POST a `/api/tickets`
2. Verificar respuesta 201
**Resultado Esperado:** Ticket creado con prioridad CRITICA
**Resultado Obtenido:** Prioridad asignada correctamente
**Estado:** Aprobado

### TKT-020: Cambiar prioridad de ticket
**Objetivo:** Actualizar prioridad
**Precondiciones:** Ticket existente
**Datos de Entrada:** prioridad: "ALTA"
**Pasos:**
1. Enviar PATCH a `/api/tickets/{id}/prioridad`
2. Verificar respuesta 200
3. Validar nueva prioridad
**Resultado Esperado:** Prioridad actualizada
**Resultado Obtenido:** Cambio exitoso
**Estado:** Aprobado

### TKT-021: Tickets por prioridad (ordenamiento)
**Objetivo:** Listar tickets ordenados por prioridad
**Pasos:**
1. Enviar GET a `/api/tickets?orden=prioridad&direccion=desc`
2. Verificar respuesta 200
**Resultado Esperado:** Tickets ordenados: CRITICA > ALTA > MEDIA > BAJA
**Resultado Obtenido:** Orden correcto
**Estado:** Aprobado

### TKT-022: Notificación al crear ticket de alta prioridad
**Objetivo:** Alertar a admins sobre ticket crítico
**Datos de Entrada:** prioridad: "CRITICA"
**Pasos:**
1. Crear ticket con prioridad crítica
2. Verificar notificación enviada a admins
**Resultado Esperado:** Notificación push/email a administradores
**Resultado Obtenido:** Notificación generada
**Estado:** Aprobado

## Cierre de Ticket

### TKT-023: Resolver ticket
**Objetivo:** Marcar ticket como resuelto
**Precondiciones:** Ticket en estado ASIGNADO
**Pasos:**
1. Enviar POST a `/api/tickets/{id}/resolver`
2. Verificar respuesta 200
3. Validar estado RESUELTO
**Resultado Esperado:** Ticket resuelto
**Resultado Obtenido:** Resolución exitosa
**Estado:** Aprobado

### TKT-024: Cerrar ticket resuelto
**Objetivo:** Cierre definitivo del ticket
**Precondiciones:** Ticket en estado RESUELTO
**Pasos:**
1. Enviar POST a `/api/tickets/{id}/cerrar`
2. Verificar respuesta 200
3. Validar estado CERRADO
**Resultado Esperado:** Ticket cerrado definitivamente
**Resultado Obtenido:** Cierre exitoso
**Estado:** Aprobado

### TKT-025: Cerrar ticket sin resolver
**Objetivo:** Bloquear cierre sin resolución
**Precondiciones:** Ticket en estado ABIERTO o ASIGNADO
**Pasos:**
1. Enviar POST a `/api/tickets/{id}/cerrar`
2. Verificar respuesta 409
**Resultado Esperado:** Error "Debe resolver el ticket antes de cerrarlo"
**Resultado Obtenido:** Error 409 correcto
**Estado:** Aprobado

### TKT-026: Reabrir ticket cerrado
**Objetivo:** Reabrir ticket previamente cerrado
**Precondiciones:** Ticket en estado CERRADO
**Pasos:**
1. Enviar POST a `/api/tickets/{id}/reabrir`
2. Verificar respuesta 200
3. Validar estado ABIERTO
**Resultado Esperado:** Ticket reabierto
**Resultado Obtenido:** Reapertura exitosa
**Estado:** Aprobado

### TKT-027: Cierre con comentario obligatorio
**Objetivo:** Requerir comentario de cierre
**Datos de Entrada:** sin comentario
**Pasos:**
1. Enviar POST a `/api/tickets/{id}/cerrar` sin comentario
2. Verificar respuesta 400
**Resultado Esperado:** Error "Comentario de cierre requerido"
**Resultado Obtenido:** Error 400 correcto
**Estado:** Aprobado

## Búsqueda y Filtros Avanzados

### TKT-028: Búsqueda por texto en asunto
**Objetivo:** Encontrar tickets por palabra clave
**Datos de Entrada:** search: "problema"
**Pasos:**
1. Enviar GET a `/api/tickets?search=problema`
2. Verificar respuesta 200
**Resultado Esperado:** Tickets con "problema" en asunto o descripción
**Resultado Obtenido:** Búsqueda correcta
**Estado:** Aprobado

### TKT-029: Filtro por fecha de creación
**Objetivo:** Tickets creados en rango
**Datos de Entrada:** fechaDesde, fechaHasta
**Pasos:**
1. Enviar GET a `/api/tickets?fechaDesde=2026-06-01&fechaHasta=2026-06-30`
2. Verificar respuesta 200
**Resultado Esperado:** Tickets del mes
**Resultado Obtenido:** Filtro correcto
**Estado:** Aprobado

### TKT-030: Filtro por operador asignado
**Objetivo:** Tickets de un operador específico
**Datos de Entrada:** asignadoAId
**Pasos:**
1. Enviar GET a `/api/tickets?asignadoAId={id}`
2. Verificar respuesta 200
**Resultado Esperado:** Tickets asignados a ese operador
**Resultado Obtenido:** Filtro correcto
**Estado:** Aprobado

### TKT-031: Reporte de tickets resueltos por operador
**Objetivo:** Métricas de productividad
**Datos de Entrada:** fechaDesde, fechaHasta
**Pasos:**
1. Enviar GET a `/api/tickets/reporte/operadores`
2. Verificar respuesta 200
**Resultado Esperado:** Tickets resueltos por cada operador
**Resultado Obtenido:** Reporte correcto
**Estado:** Aprobado

### TKT-032: Tiempo promedio de resolución
**Objetivo:** SLA - tiempo hasta cierre
**Pasos:**
1. Enviar GET a `/api/tickets/reporte/sla`
2. Verificar respuesta 200
**Resultado Esperado:** Tiempo promedio por prioridad
**Resultado Obtenido:** Reporte SLA correcto
**Estado:** Aprobado
