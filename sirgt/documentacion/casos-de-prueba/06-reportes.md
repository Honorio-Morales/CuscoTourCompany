# Módulo: Reportes (32 Casos)

## Reporte de Ventas

### REP-001: Reporte de ventas por período
**Objetivo:** Obtener ventas totales en un rango de fechas
**Precondiciones:** Reservas confirmadas con pagos
**Datos de Entrada:** fechaDesde, fechaHasta
**Pasos:**
1. Enviar GET a `/api/reportes/ventas?fechaDesde=2026-01-01&fechaHasta=2026-06-30`
2. Verificar respuesta 200
3. Validar totales
**Resultado Esperado:** Total de ingresos, cantidad de ventas, ticket promedio
**Resultado Obtenido:** Reporte generado correctamente
**Estado:** Aprobado

### REP-002: Reporte de ventas por tour
**Objetivo:** Desglose de ventas por tour
**Datos de Entrada:** agrupacion: "tour"
**Pasos:**
1. Enviar GET a `/api/reportes/ventas?agrupacion=tour`
2. Verificar respuesta 200
3. Validar agrupación
**Resultado Esperado:** Ventas agrupadas por tour con totales
**Resultado Obtenido:** Reporte agrupado correcto
**Estado:** Aprobado

### REP-003: Reporte de ventas por día
**Objetivo:** Ventas diarias en el período
**Pasos:**
1. Enviar GET a `/api/reportes/ventas?agrupacion=dia`
2. Verificar respuesta 200
**Resultado Esperado:** Serie temporal de ventas diarias
**Resultado Obtenido:** Reporte diario correcto
**Estado:** Aprobado

### REP-004: Reporte de ventas por método de pago
**Objetivo:** Ventas agrupadas por método
**Pasos:**
1. Enviar GET a `/api/reportes/ventas?agrupacion=metodo-pago`
2. Verificar respuesta 200
**Resultado Esperado:** Totales por tarjeta, transferencia, efectivo, etc.
**Resultado Obtenido:** Reporte correcto
**Estado:** Aprobado

### REP-005: Reporte de ventas sin datos
**Objetivo:** Período sin ventas
**Datos de Entrada:** fechaDesde: "2020-01-01", fechaHasta: "2020-01-31"
**Pasos:**
1. Enviar GET a `/api/reportes/ventas`
2. Verificar respuesta 200
**Resultado Esperado:** Reporte con ceros
**Resultado Obtenido:** Reporte vacío correcto
**Estado:** Aprobado

## Reporte de Ocupación

### REP-006: Reporte de ocupación por tour
**Objetivo:** Porcentaje de ocupación por tour
**Pasos:**
1. Enviar GET a `/api/reportes/ocupacion`
2. Verificar respuesta 200
3. Validar métricas
**Resultado Esperado:** Capacidad total, ocupada, porcentaje por tour
**Resultado Obtenido:** Reporte de ocupación correcto
**Estado:** Aprobado

### REP-007: Ocupación por período
**Objetivo:** Ocupación en rango de fechas
**Datos de Entrada:** fechaDesde, fechaHasta
**Pasos:**
1. Enviar GET a `/api/reportes/ocupacion?fechaDesde=2026-06-01&fechaHasta=2026-06-30`
2. Verificar respuesta 200
**Resultado Esperado:** Ocupación en el período específico
**Resultado Obtenido:** Reporte por fechas correcto
**Estado:** Aprobado

### REP-008: Tour más vendido
**Objetivo:** Identificar el tour con más reservas
**Pasos:**
1. Enviar GET a `/api/reportes/top-tours`
2. Verificar respuesta 200
3. Validar ranking
**Resultado Esperado:** Lista ordenada de tours por popularidad
**Resultado Obtenido:** Top tours correcto
**Estado:** Aprobado

### REP-009: Ocupación futura proyectada
**Objetivo:** Proyección de ocupación próxima
**Datos de Entrada:** meses: 3
**Pasos:**
1. Enviar GET a `/api/reportes/ocupacion-proyectada?meses=3`
2. Verificar respuesta 200
**Resultado Esperado:** Ocupación estimada para próximos 3 meses
**Resultado Obtenido:** Proyección correcta
**Estado:** Aprobado

### REP-010: Reporte de cancelaciones
**Objetivo:** Porcentaje de cancelaciones por tour
**Pasos:**
1. Enviar GET a `/api/reportes/cancelaciones`
2. Verificar respuesta 200
**Resultado Esperado:** Tasa de cancelación por tour y global
**Resultado Obtenido:** Reporte de cancelaciones correcto
**Estado:** Aprobado

## Reporte Financiero

### REP-011: Estado de ingresos vs egresos
**Objetivo:** Comparativa de ingresos y egresos
**Datos de Entrada:** fechaDesde, fechaHasta
**Pasos:**
1. Enviar GET a `/api/reportes/financiero`
2. Verificar respuesta 200
**Resultado Esperado:** Ingresos, egresos, saldo neto
**Resultado Obtenido:** Reporte financiero correcto
**Estado:** Aprobado

### REP-012: Proyección de ingresos
**Objetivo:** Estimar ingresos futuros
**Pasos:**
1. Enviar GET a `/api/reportes/proyeccion-ingresos`
2. Verificar respuesta 200
**Resultado Esperado:** Proyección basada en reservas confirmadas
**Resultado Obtenido:** Proyección correcta
**Estado:** Aprobado

### REP-013: Reporte de morosidad
**Objetivo:** Pagos pendientes mayores a X días
**Datos de Entrada:** dias: 30
**Pasos:**
1. Enviar GET a `/api/reportes/morosidad?dias=30`
2. Verificar respuesta 200
**Resultado Esperado:** Lista de reservas con pago vencido
**Resultado Obtenido:** Reporte de morosidad correcto
**Estado:** Aprobado

### REP-014: Reporte de reembolsos
**Objetivo:** Total reembolsado en período
**Datos de Entrada:** fechaDesde, fechaHasta
**Pasos:**
1. Enviar GET a `/api/reportes/reembolsos`
2. Verificar respuesta 200
**Resultado Esperado:** Monto total reembolsado, cantidad
**Resultado Obtenido:** Reporte correcto
**Estado:** Aprobado

### REP-015: Comparativa mes actual vs mes anterior
**Objetivo:** Variación porcentual mensual
**Pasos:**
1. Enviar GET a `/api/reportes/comparativa-mensual`
2. Verificar respuesta 200
**Resultado Esperado:** Variación en ingresos, reservas, ocupación
**Resultado Obtenido:** Comparativa correcta
**Estado:** Aprobado

## Filtros y Fechas

### REP-016: Filtro por rango de fechas inválido
**Objetivo:** Validar fechaDesde > fechaHasta
**Datos de Entrada:** fechaDesde: "2026-12-31", fechaHasta: "2026-01-01"
**Pasos:**
1. Enviar GET a `/api/reportes/ventas`
2. Verificar respuesta 400
**Resultado Esperado:** Error "Fecha desde debe ser anterior a fecha hasta"
**Resultado Obtenido:** Error 400 correcto
**Estado:** Aprobado

### REP-017: Filtro por tour específico
**Objetivo:** Reporte filtrado por tour
**Datos de Entrada:** tourId
**Pasos:**
1. Enviar GET a `/api/reportes/ventas?tourId={id}`
2. Verificar respuesta 200
**Resultado Esperado:** Solo datos del tour seleccionado
**Resultado Obtenido:** Filtro aplicado
**Estado:** Aprobado

### REP-018: Filtro por estado de reserva
**Objetivo:** Reporte por estado específico
**Datos de Entrada:** estado: "CONFIRMADA"
**Pasos:**
1. Enviar GET a `/api/reportes/ventas?estado=CONFIRMADA`
2. Verificar respuesta 200
**Resultado Esperado:** Solo reservas confirmadas
**Resultado Obtenido:** Filtro por estado correcto
**Estado:** Aprobado

### REP-019: Filtro combinado (fecha + tour + estado)
**Objetivo:** Múltiples filtros simultáneos
**Datos de Entrada:** fechaDesde, fechaHasta, tourId, estado
**Pasos:**
1. Enviar GET a `/api/reportes/ventas` con todos los filtros
2. Verificar respuesta 200
**Resultado Esperado:** Datos filtrados por todos los criterios
**Resultado Obtenido:** Filtros combinados correctos
**Estado:** Aprobado

### REP-020: Sin filtros - último mes por defecto
**Objetivo:** Reporte sin parámetros usa mes actual
**Pasos:**
1. Enviar GET a `/api/reportes/ventas` sin parámetros
2. Verificar respuesta 200
3. Validar que es del último mes
**Resultado Esperado:** Reporte del mes actual por defecto
**Resultado Obtenido:** Default correcto
**Estado:** Aprobado

## Exportación

### REP-021: Exportar reporte a PDF
**Objetivo:** Descargar reporte en PDF
**Datos de Entrada:** tipo: "ventas", formato: "pdf"
**Pasos:**
1. Enviar GET a `/api/reportes/exportar?tipo=ventas&formato=pdf`
2. Verificar respuesta 200
3. Validar Content-Type: application/pdf
**Resultado Esperado:** PDF generado y descargable
**Resultado Obtenido:** Exportación PDF exitosa
**Estado:** Aprobado

### REP-022: Exportar reporte a Excel
**Objetivo:** Descargar reporte en XLSX
**Datos de Entrada:** formato: "xlsx"
**Pasos:**
1. Enviar GET a `/api/reportes/exportar?tipo=ventas&formato=xlsx`
2. Verificar respuesta 200
**Resultado Esperado:** Archivo Excel descargable
**Resultado Obtenido:** Exportación Excel exitosa
**Estado:** Aprobado

### REP-023: Exportar reporte a CSV
**Objetivo:** Descargar reporte en CSV
**Datos de Entrada:** formato: "csv"
**Pasos:**
1. Enviar GET a `/api/reportes/exportar?tipo=ventas&formato=csv`
2. Verificar respuesta 200
**Resultado Esperado:** CSV con datos planos
**Resultado Obtenido:** Exportación CSV exitosa
**Estado:** Aprobado

### REP-024: Exportar con formato no soportado
**Objetivo:** Validar formato de exportación
**Datos de Entrada:** formato: "xml"
**Pasos:**
1. Enviar GET a `/api/reportes/exportar`
2. Verificar respuesta 400
**Resultado Esperado:** Error "Formato no soportado"
**Resultado Obtenido:** Error 400 correcto
**Estado:** Aprobado

### REP-025: Exportar reporte vacío
**Objetivo:** Exportar período sin datos
**Datos de Entrada:** fechaDesde: "2020-01-01", fechaHasta: "2020-01-31"
**Pasos:**
1. Enviar GET a `/api/reportes/exportar?tipo=ventas&formato=pdf`
2. Verificar respuesta 200
**Resultado Esperado:** PDF con "Sin datos" o tabla vacía
**Resultado Obtenido:** PDF generado sin datos
**Estado:** Aprobado

## Dashboard

### REP-026: KPIs del dashboard
**Objetivo:** Obtener indicadores principales
**Pasos:**
1. Enviar GET a `/api/dashboard/kpis`
2. Verificar respuesta 200
3. Validar estructura
**Resultado Esperado:** Total reservas, ingresos, ocupación, cancelaciones
**Resultado Obtenido:** KPIs correctos
**Estado:** Aprobado

### REP-027: Reservas mensuales (gráfico)
**Objetivo:** Datos para gráfico de tendencia
**Datos de Entrada:** meses: 12
**Pasos:**
1. Enviar GET a `/api/dashboard/monthly-reservations?meses=12`
2. Verificar respuesta 200
3. Validar estructura mensual
**Resultado Esperado:** Array con reservas por mes
**Resultado Obtenido:** Datos para gráfico correctos
**Estado:** Aprobado

### REP-028: Reservas recientes
**Objetivo:** Últimas reservas para vista rápida
**Datos de Entrada:** limit: 5
**Pasos:**
1. Enviar GET a `/api/dashboard/recent-reservations?limit=5`
2. Verificar respuesta 200
**Resultado Esperado:** Últimas 5 reservas con detalles
**Resultado Obtenido:** Lista correcta
**Estado:** Aprobado

### REP-029: Dashboard sin datos
**Objetivo:** Sistema nuevo sin reservas
**Precondiciones:** Base de datos vacía
**Pasos:**
1. Enviar GET a `/api/dashboard/kpis`
2. Verificar respuesta 200
**Resultado Esperado:** KPIs en cero
**Resultado Obtenido:** Dashboard vacío correcto
**Estado:** Aprobado

## Reportes Personalizados

### REP-030: Crear reporte personalizado
**Objetivo:** Usuario guarda configuración de reporte
**Datos de Entrada:** nombre: "Mi Reporte", filtros: {fechaDesde, fechaHasta}, columnas: ["fecha", "tour", "monto"]
**Pasos:**
1. Enviar POST a `/api/reportes/personalizados`
2. Verificar respuesta 201
**Resultado Esperado:** Reporte guardado con ID
**Resultado Obtenido:** Reporte personalizado creado
**Estado:** Aprobado

### REP-031: Ejecutar reporte personalizado guardado
**Objetivo:** Correr reporte previamente configurado
**Precondiciones:** Reporte personalizado existe
**Pasos:**
1. Enviar GET a `/api/reportes/personalizados/{id}/ejecutar`
2. Verificar respuesta 200
3. Validar datos según configuración
**Resultado Esperado:** Datos filtrados según configuración guardada
**Resultado Obtenido:** Ejecución correcta
**Estado:** Aprobado

### REP-032: Listar reportes personalizados del usuario
**Objetivo:** Ver reportes guardados
**Pasos:**
1. Enviar GET a `/api/reportes/personalizados`
2. Verificar respuesta 200
**Resultado Esperado:** Lista de reportes del usuario
**Resultado Obtenido:** Listado correcto
**Estado:** Aprobado
