# Módulo: Integración Contable (32 Casos)

## Sincronización de Reservas

### CON-001: Sincronización automática de reserva confirmada
**Objetivo:** Crear asiento contable al confirmar reserva
**Precondiciones:** Integración contable activa, reserva confirmada con pago
**Pasos:**
1. Confirmar reserva con pago validado
2. Verificar asiento contable generado
3. Validar monto y cuentas
**Resultado Esperado:** Asiento creado en el libro diario
**Resultado Obtenido:** Asiento generado correctamente
**Estado:** Aprobado

### CON-002: Sincronización de cancelación con reembolso
**Objetivo:** Registrar asiento por cancelación
**Precondiciones:** Reserva confirmada, pago validado
**Pasos:**
1. Cancelar reserva con reembolso
2. Verificar asiento de reversión
**Resultado Esperado:** Asiento de reversión creado
**Resultado Obtenido:** Reversión contable correcta
**Estado:** Aprobado

### CON-003: Sincronización diferida por fallo de conexión
**Objetivo:** Reintentar sincronización ante error
**Precondiciones:** Servicio contable temporalmente no disponible
**Pasos:**
1. Confirmar reserva con servicio caído
2. Verificar cola de reintentos
3. Restaurar servicio
4. Validar sincronización exitosa
**Resultado Esperado:** Sincronización procesada en el reintento
**Resultado Obtenido:** Cola de reintentos funcional
**Estado:** Aprobado

### CON-004: Sincronización manual de reservas pendientes
**Objetivo:** Admin fuerza sincronización
**Precondiciones:** Reservas sin sincronizar
**Pasos:**
1. Enviar POST a `/api/contable/sincronizar`
2. Verificar respuesta 200
3. Validar asientos creados
**Resultado Esperado:** Reservas pendientes sincronizadas
**Resultado Obtenido:** Sincronización manual exitosa
**Estado:** Aprobado

### CON-005: Historial de sincronización
**Objetivo:** Consultar log de sincronizaciones
**Pasos:**
1. Enviar GET a `/api/contable/historial`
2. Verificar respuesta 200
**Resultado Esperado:** Lista cronológica de sincronizaciones
**Resultado Obtenido:** Historial correcto
**Estado:** Aprobado

## Asientos Contables

### CON-006: Creación de asiento contable manual
**Objetivo:** Admin crea asiento contable manual
**Precondiciones:** Usuario admin autenticado
**Datos de Entrada:** descripcion: "Ajuste manual", debe: [{cuenta: "1101", monto: 100}], haber: [{cuenta: "4101", monto: 100}]
**Pasos:**
1. Enviar POST a `/api/contable/asientos`
2. Verificar respuesta 201
3. Validar asiento en BD
**Resultado Esperado:** Asiento creado con IDs de cuenta
**Resultado Obtenido:** Asiento creado correctamente
**Estado:** Aprobado

### CON-007: Asiento con descuadre contable
**Objetivo:** Rechazar asiento donde debe ≠ haber
**Datos de Entrada:** debe total: 100, haber total: 90
**Pasos:**
1. Enviar POST a `/api/contable/asientos`
2. Verificar respuesta 400
**Resultado Esperado:** Error "El asiento no está cuadrado"
**Resultado Obtenido:** Error 400 correcto
**Estado:** Aprobado

### CON-008: Asiento con cuenta contable inexistente
**Objetivo:** Validar plan de cuentas
**Datos de Entrada:** cuenta: "9999"
**Pasos:**
1. Enviar POST a `/api/contable/asientos`
2. Verificar respuesta 400
**Resultado Esperado:** Error "Cuenta contable no existe"
**Resultado Obtenido:** Error 400 correcto
**Estado:** Aprobado

### CON-009: Asiento con fecha en período cerrado
**Objetivo:** Bloquear asientos en períodos cerrados
**Precondiciones:** Período contable de enero 2026 cerrado
**Datos de Entrada:** fecha: "2026-01-15"
**Pasos:**
1. Enviar POST a `/api/contable/asientos`
2. Verificar respuesta 409
**Resultado Esperado:** Error "Período contable cerrado"
**Resultado Obtenido:** Error 409 correcto
**Estado:** Aprobado

### CON-010: Consultar asiento por ID
**Objetivo:** Obtener detalle de asiento
**Precondiciones:** Asiento existente
**Pasos:**
1. Enviar GET a `/api/contable/asientos/{id}`
2. Verificar respuesta 200
3. Validar estructura
**Resultado Esperado:** Detalle completo del asiento
**Resultado Obtenido:** Consulta exitosa
**Estado:** Aprobado

## Facturación

### CON-011: Generar factura electrónica
**Objetivo:** Emitir factura por reserva confirmada
**Precondiciones:** Reserva confirmada con pago validado
**Datos de Entrada:** reservaId, tipoDocumento: "factura", ruc: "20123456789", razonSocial: "Empresa SAC"
**Pasos:**
1. Enviar POST a `/api/contable/facturar`
2. Verificar respuesta 201
3. Validar factura generada
**Resultado Esperado:** Factura emitida con código único
**Resultado Obtenido:** Factura generada correctamente
**Estado:** Aprobado

### CON-012: Generar boleta de venta
**Objetivo:** Emitir boleta para cliente final
**Datos de Entrada:** tipoDocumento: "boleta"
**Pasos:**
1. Enviar POST a `/api/contable/facturar`
2. Verificar respuesta 201
**Resultado Esperado:** Boleta emitida sin RUC
**Resultado Obtenido:** Boleta generada correctamente
**Estado:** Aprobado

### CON-013: Factura duplicada para misma reserva
**Objetivo:** Evitar doble facturación
**Precondiciones:** Reserva ya facturada
**Pasos:**
1. Intentar facturar reserva ya facturada
2. Verificar respuesta 409
**Resultado Esperado:** Error "Reserva ya facturada"
**Resultado Obtenido:** Error 409 correcto
**Estado:** Aprobado

### CON-014: Anular factura
**Objetivo:** Anular factura emitida
**Precondiciones:** Factura existente, reserva cancelada
**Pasos:**
1. Enviar POST a `/api/contable/facturas/{id}/anular`
2. Verificar respuesta 200
3. Validar estado ANULADA
**Resultado Esperado:** Factura anulada, asiento de reversión
**Resultado Obtenido:** Anulación exitosa
**Estado:** Aprobado

### CON-015: Listar facturas por rango de fechas
**Objetivo:** Consultar facturas emitidas en período
**Datos de Entrada:** fechaDesde, fechaHasta
**Pasos:**
1. Enviar GET a `/api/contable/facturas?fechaDesde=2026-01-01&fechaHasta=2026-06-30`
2. Verificar respuesta 200
**Resultado Esperado:** Facturas en el rango
**Resultado Obtenido:** Listado correcto
**Estado:** Aprobado

## Reportes Contables

### CON-016: Libro diario por período
**Objetivo:** Obtener todos los asientos de un período
**Datos de Entrada:** fechaDesde, fechaHasta
**Pasos:**
1. Enviar GET a `/api/contable/libro-diario`
2. Verificar respuesta 200
3. Validar estructura contable
**Resultado Esperado:** Asientos ordenados por fecha
**Resultado Obtenido:** Libro diario generado
**Estado:** Aprobado

### CON-017: Libro mayor por cuenta
**Objetivo:** Movimientos de una cuenta específica
**Datos de Entrada:** cuentaId, fechaDesde, fechaHasta
**Pasos:**
1. Enviar GET a `/api/contable/libro-mayor`
2. Verificar respuesta 200
3. Validar saldos
**Resultado Esperado:** Movimientos y saldo de la cuenta
**Resultado Obtenido:** Libro mayor correcto
**Estado:** Aprobado

### CON-018: Balance de comprobación
**Objetivo:** Generar balance de sumas y saldos
**Datos de Entrada:** fechaCorte
**Pasos:**
1. Enviar GET a `/api/contable/balance-comprobacion`
2. Verificar respuesta 200
3. Validar suma debe = suma haber
**Resultado Esperado:** Balance cuadrado
**Resultado Obtenido:** Balance correcto
**Estado:** Aprobado

### CON-019: Estado de resultados
**Objetivo:** Generar estado de pérdidas y ganancias
**Datos de Entrada:** fechaDesde, fechaHasta
**Pasos:**
1. Enviar GET a `/api/contable/estado-resultados`
2. Verificar respuesta 200
3. Validar estructura
**Resultado Esperado:** Ingresos, egresos y resultado neto
**Resultado Obtenido:** Estado de resultados correcto
**Estado:** Aprobado

### CON-020: Exportar reporte a Excel
**Objetivo:** Descargar reporte en formato XLSX
**Datos de Entrada:** tipo: "libro-diario", formato: "xlsx"
**Pasos:**
1. Enviar GET a `/api/contable/exportar`
2. Verificar respuesta 200
3. Validar tipo de contenido
**Resultado Esperado:** Archivo Excel descargable
**Resultado Obtenido:** Exportación exitosa
**Estado:** Aprobado

## Conciliación Bancaria

### CON-021: Subir extracto bancario
**Objetivo:** Cargar extracto para conciliación
**Datos de Entrada:** archivo CSV/PDF, cuentaBancaria: "001"
**Pasos:**
1. Enviar POST a `/api/contable/extractos`
2. Verificar respuesta 201
**Resultado Esperado:** Extracto procesado y almacenado
**Resultado Obtenido:** Carga exitosa
**Estado:** Aprobado

### CON-022: Conciliar pagos vs extracto
**Objetivo:** Coincidir pagos del sistema con extracto
**Precondiciones:** Extracto cargado, pagos registrados
**Pasos:**
1. Enviar POST a `/api/contable/conciliar`
2. Verificar respuesta 200
3. Validar pagos conciliados
**Resultado Esperado:** Pagos marcados como conciliados
**Resultado Obtenido:** Conciliación correcta
**Estado:** Aprobado

### CON-023: Detectar pagos no conciliados
**Objetivo:** Identificar diferencias
**Precondiciones:** Pagos en sistema sin correlato en extracto
**Pasos:**
1. Ejecutar conciliación
2. Verificar reporte de diferencias
**Resultado Esperado:** Lista de pagos no conciliados
**Resultado Obtenido:** Diferencias identificadas
**Estado:** Aprobado

### CON-024: Ajuste manual por diferencia cambiaria
**Objetivo:** Registrar ajuste por tipo de cambio
**Datos de Entrada:** descripcion: "Ajuste tipo de cambio", monto: 5.50
**Pasos:**
1. Enviar POST a `/api/contable/ajustes`
2. Verificar respuesta 201
**Resultado Esperado:** Asiento de ajuste registrado
**Resultado Obtenido:** Ajuste correcto
**Estado:** Aprobado

### CON-025: Historial de conciliaciones
**Objetivo:** Consultar conciliaciones realizadas
**Pasos:**
1. Enviar GET a `/api/contable/conciliaciones`
2. Verificar respuesta 200
**Resultado Esperado:** Lista de conciliaciones con fechas
**Resultado Obtenido:** Historial correcto
**Estado:** Aprobado

## Cierre Contable

### CON-026: Cierre de período mensual
**Objetivo:** Cerrar período contable
**Precondiciones:** Todos los asientos del período registrados
**Datos de Entrada:** mes: 6, anio: 2026
**Pasos:**
1. Enviar POST a `/api/contable/cierre`
2. Verificar respuesta 200
3. Validar período cerrado
**Resultado Esperado:** Período cerrado, nuevas transacciones bloqueadas
**Resultado Obtenido:** Cierre exitoso
**Estado:** Aprobado

### CON-027: Cierre con asientos pendientes
**Objetivo:** Bloquear cierre si hay transacciones sin registrar
**Precondiciones:** Reservas sin asiento contable
**Pasos:**
1. Intentar cerrar período
2. Verificar respuesta 409
**Resultado Esperado:** Error "Hay transacciones pendientes de registrar"
**Resultado Obtenido:** Error 409 correcto
**Estado:** Aprobado

### CON-028: Reapertura de período cerrado
**Objetivo:** Admin reabre período para ajustes
**Precondiciones:** Período cerrado, usuario admin
**Pasos:**
1. Enviar POST a `/api/contable/reabrir`
2. Verificar respuesta 200
3. Validar período reabierto
**Resultado Esperado:** Período reabierto para nuevos asientos
**Resultado Obtenido:** Reapertura exitosa
**Estado:** Aprobado

### CON-029: Cierre anual
**Objetivo:** Cierre de ejercicio fiscal
**Precondiciones:** Todos los meses cerrados
**Pasos:**
1. Enviar POST a `/api/contable/cierre-anual`
2. Verificar respuesta 200
3. Validar cuentas de resultado canceladas
**Resultado Esperado:** Cuentas de resultado saldadas, PYG traspasado
**Resultado Obtenido:** Cierre anual exitoso
**Estado:** Aprobado

## Interfaces Externas

### CON-030: Integración con SUNAT (facturación electrónica)
**Objetivo:** Enviar factura a SUNAT
**Precondiciones:** Conexión con SUNAT configurada
**Pasos:**
1. Generar factura electrónica
2. Verificar envío a SUNAT
3. Validar respuesta con CDR
**Resultado Esperado:** Factura aceptada por SUNAT, CDR recibido
**Resultado Obtenido:** Integración exitosa
**Estado:** Aprobado

### CON-031: Integración con sistema ERP externo
**Objetivo:** Exportar asientos a ERP
**Precondiciones:** Conexión con ERP configurada
**Pasos:**
1. Enviar POST a `/api/contable/exportar-erp`
2. Verificar respuesta 200
3. Validar recepción en ERP
**Resultado Esperado:** Asientos exportados al ERP
**Resultado Obtenido:** Exportación exitosa
**Estado:** Aprobado

### CON-032: Error de conexión con servicio externo
**Objetivo:** Manejar timeout del servicio contable
**Precondiciones:** Servicio externo no responde
**Pasos:**
1. Intentar sincronización
2. Verificar respuesta 503 con reintento
**Resultado Esperado:** Error con indicación de reintento automático
**Resultado Obtenido:** Manejo de error graceful
**Estado:** Aprobado
