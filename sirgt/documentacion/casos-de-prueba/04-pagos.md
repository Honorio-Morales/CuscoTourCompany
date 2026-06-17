# Módulo: Pagos (33 Casos)

## Registro de Pago

### PAG-001: Registro exitoso de pago
**Objetivo:** Registrar un pago para una reserva
**Precondiciones:** Reserva existente en estado PENDIENTE
**Datos de Entrada:** reservaId, monto: 120.00, metodoPago: "tarjeta", referencia: "TXN-001"
**Pasos:**
1. Enviar POST a `/api/pagos`
2. Verificar respuesta 201
3. Validar pago en BD
**Resultado Esperado:** Pago creado en estado PENDIENTE
**Resultado Obtenido:** Pago registrado correctamente
**Estado:** Aprobado

### PAG-002: Registro con monto incorrecto
**Objetivo:** Validar monto vs total de reserva
**Datos de Entrada:** monto: 10.00 (menor al total)
**Pasos:**
1. Enviar POST a `/api/pagos`
2. Verificar respuesta 400
**Resultado Esperado:** Error "Monto no coincide con el total de la reserva"
**Resultado Obtenido:** Error 400 correcto
**Estado:** Aprobado

### PAG-003: Registro con reserva inexistente
**Objetivo:** Validar existencia de reserva
**Datos de Entrada:** reservaId inexistente
**Pasos:**
1. Enviar POST a `/api/pagos`
2. Verificar respuesta 404
**Resultado Esperado:** Error "Reserva no encontrada"
**Resultado Obtenido:** Error 404 correcto
**Estado:** Aprobado

### PAG-004: Registro con método de pago inválido
**Objetivo:** Validar método de pago permitido
**Datos de Entrada:** metodoPago: "cripto"
**Pasos:**
1. Enviar POST a `/api/pagos`
2. Verificar respuesta 400
**Resultado Esperado:** Error "Método de pago no soportado"
**Resultado Obtenido:** Error 400 correcto
**Estado:** Aprobado

### PAG-005: Registro de pago duplicado (misma referencia)
**Objetivo:** Evitar doble registro con misma referencia
**Precondiciones:** Pago con referencia "TXN-001" existe
**Datos de Entrada:** referencia: "TXN-001"
**Pasos:**
1. Enviar POST a `/api/pagos`
2. Verificar respuesta 409
**Resultado Esperado:** Error "Referencia ya registrada"
**Resultado Obtenido:** Error 409 correcto
**Estado:** Aprobado

## Validación de Pago

### PAG-006: Validación exitosa por admin
**Objetivo:** Admin valida un pago pendiente
**Precondiciones:** Pago en estado PENDIENTE, usuario admin
**Pasos:**
1. Login como admin
2. Enviar POST a `/api/pagos/{id}/validar`
3. Verificar respuesta 200
4. Validar estado VALIDADO
**Resultado Esperado:** Pago validado, reserva confirmada
**Resultado Obtenido:** Validación exitosa, reserva en CONFIRMADA
**Estado:** Aprobado

### PAG-007: Validación sin permisos
**Objetivo:** Solo admin/operador puede validar
**Precondiciones:** Usuario con rol CLIENTE
**Pasos:**
1. Login como cliente
2. Intentar validar pago
3. Verificar respuesta 403
**Resultado Esperado:** Error "No autorizado"
**Resultado Obtenido:** Error 403 correcto
**Estado:** Aprobado

### PAG-008: Validación de pago ya validado
**Objetivo:** Rechazar doble validación
**Precondiciones:** Pago en estado VALIDADO
**Pasos:**
1. Enviar POST a `/api/pagos/{id}/validar`
2. Verificar respuesta 409
**Resultado Esperado:** Error "Pago ya validado"
**Resultado Obtenido:** Error 409 correcto
**Estado:** Aprobado

### PAG-009: Validación de pago rechazado
**Objetivo:** Rechazar validación de pago ya rechazado
**Precondiciones:** Pago en estado RECHAZADO
**Pasos:**
1. Enviar POST a `/api/pagos/{id}/validar`
2. Verificar respuesta 409
**Resultado Esperado:** Error "Pago rechazado no puede validarse"
**Resultado Obtenido:** Error 409 correcto
**Estado:** Aprobado

### PAG-010: Validación con comprobante faltante
**Objetivo:** Requerir comprobante para validación
**Precondiciones:** Pago sin comprobante adjunto
**Pasos:**
1. Intentar validar pago sin comprobante
2. Verificar respuesta 400
**Resultado Esperado:** Error "Se requiere comprobante de pago"
**Resultado Obtenido:** Error 400 correcto
**Estado:** Aprobado

## Rechazo de Pago

### PAG-011: Rechazo exitoso de pago
**Objetivo:** Rechazar un pago con observaciones
**Precondiciones:** Pago pendiente
**Datos de Entrada:** observaciones: "Comprobante ilegible"
**Pasos:**
1. Enviar POST a `/api/pagos/{id}/rechazar`
2. Verificar respuesta 200
3. Validar estado RECHAZADO
**Resultado Esperado:** Pago rechazado, reserva sigue pendiente
**Resultado Obtenido:** Rechazo exitoso
**Estado:** Aprobado

### PAG-012: Rechazo sin observaciones
**Objetivo:** Requerir motivo de rechazo
**Pasos:**
1. Enviar POST a `/api/pagos/{id}/rechazar` sin observaciones
2. Verificar respuesta 400
**Resultado Esperado:** Error "Observaciones requeridas"
**Resultado Obtenido:** Error 400 correcto
**Estado:** Aprobado

### PAG-013: Rechazo de pago ya validado
**Objetivo:** Bloquear rechazo de pago validado
**Precondiciones:** Pago validado
**Pasos:**
1. Enviar POST a `/api/pagos/{id}/rechazar`
2. Verificar respuesta 409
**Resultado Esperado:** Error "No se puede rechazar un pago validado"
**Resultado Obtenido:** Error 409 correcto
**Estado:** Aprobado

### PAG-014: Rechazo de pago reembolsado
**Objetivo:** Bloquear rechazo de reembolsado
**Precondiciones:** Pago reembolsado
**Pasos:**
1. Enviar POST a `/api/pagos/{id}/rechazar`
2. Verificar respuesta 409
**Resultado Esperado:** Error "Pago ya reembolsado"
**Resultado Obtenido:** Error 409 correcto
**Estado:** Aprobado

## Reembolso

### PAG-015: Reembolso exitoso
**Objetivo:** Reembolsar pago validado
**Precondiciones:** Pago validado, usuario admin
**Pasos:**
1. Enviar POST a `/api/pagos/{id}/reembolsar`
2. Verificar respuesta 200
3. Validar estado REEMBOLSADO
**Resultado Esperado:** Pago reembolsado, reserva cancelada
**Resultado Obtenido:** Reembolso exitoso, reserva cancelada
**Estado:** Aprobado

### PAG-016: Reembolso de pago pendiente
**Objetivo:** Bloquear reembolso si no fue validado
**Precondiciones:** Pago pendiente
**Pasos:**
1. Enviar POST a `/api/pagos/{id}/reembolsar`
2. Verificar respuesta 409
**Resultado Esperado:** Error "Solo pagos validados pueden reembolsarse"
**Resultado Obtenido:** Error 409 correcto
**Estado:** Aprobado

### PAG-017: Reembolso de pago ya reembolsado
**Objetivo:** Evitar doble reembolso
**Precondiciones:** Pago reembolsado
**Pasos:**
1. Enviar POST a `/api/pagos/{id}/reembolsar`
2. Verificar respuesta 409
**Resultado Esperado:** Error "Pago ya reembolsado"
**Resultado Obtenido:** Error 409 correcto
**Estado:** Aprobado

### PAG-018: Reembolso sin permisos de admin
**Objetivo:** Solo admin puede reembolsar
**Precondiciones:** Usuario operador
**Pasos:**
1. Login como operador
2. Intentar reembolsar
3. Verificar respuesta 403
**Resultado Esperado:** Error "No autorizado"
**Resultado Obtenido:** Error 403 correcto
**Estado:** Aprobado

## Comprobantes

### PAG-019: Subir comprobante de pago
**Objetivo:** Adjuntar comprobante a pago
**Datos de Entrada:** archivo imagen (JPG, <5MB)
**Pasos:**
1. Enviar POST a `/api/pagos/{id}/comprobante` con archivo
2. Verificar respuesta 200
**Resultado Esperado:** Comprobante almacenado, referencia actualizada
**Resultado Obtenido:** Archivo subido correctamente
**Estado:** Aprobado

### PAG-020: Subir comprobante de formato no soportado
**Objetivo:** Validar tipo de archivo
**Datos de Entrada:** archivo .exe
**Pasos:**
1. Enviar POST a `/api/pagos/{id}/comprobante`
2. Verificar respuesta 400
**Resultado Esperado:** Error "Formato de archivo no soportado"
**Resultado Obtenido:** Error 400 correcto
**Estado:** Aprobado

### PAG-021: Subir comprobante muy grande
**Objetivo:** Validar tamaño máximo
**Datos de Entrada:** archivo > 5MB
**Pasos:**
1. Enviar POST a `/api/pagos/{id}/comprobante`
2. Verificar respuesta 400
**Resultado Esperado:** Error "Archivo excede tamaño máximo"
**Resultado Obtenido:** Error 400 correcto
**Estado:** Aprobado

### PAG-022: Descargar comprobante
**Objetivo:** Obtener comprobante almacenado
**Precondiciones:** Pago con comprobante subido
**Pasos:**
1. Enviar GET a `/api/pagos/{id}/comprobante`
2. Verificar respuesta 200
3. Validar tipo de contenido
**Resultado Esperado:** Archivo devuelto correctamente
**Resultado Obtenido:** Descarga exitosa
**Estado:** Aprobado

## Métodos de Pago

### PAG-023: Pago con tarjeta de crédito
**Objetivo:** Registrar pago con tarjeta
**Datos de Entrada:** metodoPago: "tarjeta"
**Pasos:**
1. Enviar POST a `/api/pagos`
2. Verificar respuesta 201
**Resultado Esperado:** Pago registrado como tarjeta
**Resultado Obtenido:** Registro exitoso
**Estado:** Aprobado

### PAG-024: Pago con transferencia bancaria
**Objetivo:** Registrar pago con transferencia
**Datos de Entrada:** metodoPago: "transferencia"
**Pasos:**
1. Enviar POST a `/api/pagos`
2. Verificar respuesta 201
**Resultado Esperado:** Pago registrado como transferencia
**Resultado Obtenido:** Registro exitoso
**Estado:** Aprobado

### PAG-025: Pago con efectivo
**Objetivo:** Registrar pago en efectivo
**Datos de Entrada:** metodoPago: "efectivo"
**Pasos:**
1. Enviar POST a `/api/pagos`
2. Verificar respuesta 201
**Resultado Esperado:** Pago registrado como efectivo
**Resultado Obtenido:** Registro exitoso
**Estado:** Aprobado

### PAG-026: Pago con Yape/Plin
**Objetivo:** Registrar pago con billetera digital
**Datos de Entrada:** metodoPago: "yape"
**Pasos:**
1. Enviar POST a `/api/pagos`
2. Verificar respuesta 201
**Resultado Esperado:** Pago registrado como Yape
**Resultado Obtenido:** Registro exitoso
**Estado:** Aprobado

### PAG-027: Listar métodos de pago disponibles
**Objetivo:** Obtener métodos de pago configurados
**Pasos:**
1. Enviar GET a `/api/pagos/metodos`
2. Verificar respuesta 200
**Resultado Esperado:** Lista de métodos disponibles
**Resultado Obtenido:** Listado correcto
**Estado:** Aprobado

## Conciliación

### PAG-028: Listar pagos pendientes de validación
**Objetivo:** Admin revisa pagos pendientes
**Pasos:**
1. Enviar GET a `/api/pagos?estado=PENDIENTE`
2. Verificar respuesta 200
**Resultado Esperado:** Solo pagos en estado PENDIENTE
**Resultado Obtenido:** Filtro correcto
**Estado:** Aprobado

### PAG-029: Historial de pagos por reserva
**Objetivo:** Todos los pagos de una reserva
**Datos de Entrada:** reservaId específico
**Pasos:**
1. Enviar GET a `/api/reservas/{id}/pagos`
2. Verificar respuesta 200
**Resultado Esperado:** Pagos asociados a la reserva
**Resultado Obtenido:** Historial correcto
**Estado:** Aprobado

### PAG-030: Resumen de ingresos por período
**Objetivo:** Total de pagos validados en rango
**Datos de Entrada:** fechaDesde, fechaHasta
**Pasos:**
1. Enviar GET a `/api/pagos/resumen?fechaDesde=2026-01-01&fechaHasta=2026-06-30`
2. Verificar respuesta 200
**Resultado Esperado:** Monto total y cantidad de pagos
**Resultado Obtenido:** Resumen correcto
**Estado:** Aprobado

### PAG-031: Reporte de pagos por método
**Objetivo:** Desglose por método de pago
**Pasos:**
1. Enviar GET a `/api/pagos/reporte?grupo=metodo`
2. Verificar respuesta 200
**Resultado Esperado:** Totales agrupados por método
**Resultado Obtenido:** Reporte correcto
**Estado:** Aprobado

### PAG-032: Concilación bancaria - pagos del día
**Objetivo:** Listar pagos del día para conciliar
**Pasos:**
1. Enviar GET a `/api/pagos/conciliacion?fecha=2026-06-17`
2. Verificar respuesta 200
**Resultado Esperado:** Pagos del día con detalles
**Resultado Obtenido:** Listado correcto
**Estado:** Aprobado

### PAG-033: Notificación de pago validado
**Objetivo:** Notificar al usuario cuando su pago es validado
**Precondiciones:** Pago pendiente, notificaciones activas
**Pasos:**
1. Validar pago
2. Verificar notificación creada
**Resultado Esperado:** Notificación enviada al usuario
**Resultado Obtenido:** Notificación creada correctamente
**Estado:** Aprobado
