# Módulo: Clientes (33 Casos)

## Creación de Cliente

### CLI-001: Creación exitosa de cliente
**Objetivo:** Verificar registro de nuevo cliente
**Precondiciones:** Usuario autenticado como OPERADOR
**Datos de Entrada:** nombre: "Carlos", apellido: "Lopez", email: "carlos@mail.com", telefono: "999111222", documento: "87654321"
**Pasos:**
1. Enviar POST a `/api/clientes` con datos válidos
2. Verificar respuesta 201
3. Validar cliente creado en BD
**Resultado Esperado:** Cliente creado con ID único
**Resultado Obtenido:** Cliente registrado correctamente
**Estado:** Aprobado

### CLI-002: Creación con email duplicado
**Objetivo:** Rechazar cliente con email existente
**Precondiciones:** Cliente con email "carlos@mail.com" existe
**Datos de Entrada:** email: "carlos@mail.com"
**Pasos:**
1. Enviar POST a `/api/clientes`
2. Verificar respuesta 409
**Resultado Esperado:** Error "El email ya está registrado"
**Resultado Obtenido:** Error 409 correcto
**Estado:** Aprobado

### CLI-003: Creación con documento duplicado
**Objetivo:** Rechazar cliente con mismo documento
**Precondiciones:** Cliente con documento "87654321" existe
**Datos de Entrada:** documento: "87654321"
**Pasos:**
1. Enviar POST a `/api/clientes`
2. Verificar respuesta 409
**Resultado Esperado:** Error "El documento ya existe"
**Resultado Obtenido:** Error 409 correcto
**Estado:** Aprobado

### CLI-004: Creación con datos incompletos
**Objetivo:** Validar campos obligatorios
**Datos de Entrada:** solo email: "test@mail.com"
**Pasos:**
1. Enviar POST a `/api/clientes`
2. Verificar respuesta 400
**Resultado Esperado:** Error de validación
**Resultado Obtenido:** Error 400 con detalle
**Estado:** Aprobado

### CLI-005: Creación como CLIENTE sin permisos
**Objetivo:** Bloquear creación por rol no autorizado
**Precondiciones:** Usuario con rol CLIENTE
**Pasos:**
1. Enviar POST a `/api/clientes`
2. Verificar respuesta 403
**Resultado Esperado:** Error "No autorizado"
**Resultado Obtenido:** Error 403 correcto
**Estado:** Aprobado

## Edición de Cliente

### CLI-006: Actualización exitosa de datos
**Objetivo:** Modificar datos de cliente existente
**Precondiciones:** Cliente con ID válido
**Datos de Entrada:** nombre: "Carlos Updated", telefono: "999333444"
**Pasos:**
1. Enviar PATCH a `/api/clientes/{id}`
2. Verificar respuesta 200
3. Validar cambios en BD
**Resultado Esperado:** Datos actualizados correctamente
**Resultado Obtenido:** Actualización exitosa
**Estado:** Aprobado

### CLI-007: Actualización de cliente inexistente
**Objetivo:** Manejar ID inválido
**Datos de Entrada:** id inexistente
**Pasos:**
1. Enviar PATCH a `/api/clientes/{id-invalido}`
2. Verificar respuesta 404
**Resultado Esperado:** Error "Cliente no encontrado"
**Resultado Obtenido:** Error 404 correcto
**Estado:** Aprobado

### CLI-008: Actualización con email duplicado
**Objetivo:** Rechazar cambio a email ya usado
**Precondiciones:** Otro cliente tiene ese email
**Datos de Entrada:** email de otro cliente
**Pasos:**
1. Enviar PATCH a `/api/clientes/{id}`
2. Verificar respuesta 409
**Resultado Esperado:** Error "Email en uso"
**Resultado Obtenido:** Error 409 correcto
**Estado:** Aprobado

### CLI-009: Actualización parcial (solo un campo)
**Objetivo:** Verificar PATCH parcial
**Datos de Entrada:** solo telefono: "999555666"
**Pasos:**
1. Enviar PATCH a `/api/clientes/{id}`
2. Verificar respuesta 200
3. Validar solo teléfono modificado
**Resultado Esperado:** Solo el campo enviado se actualiza
**Resultado Obtenido:** Actualización parcial correcta
**Estado:** Aprobado

### CLI-010: Actualización con datos inválidos
**Objetivo:** Validar formato de datos
**Datos de Entrada:** email: "email-invalido"
**Pasos:**
1. Enviar PATCH a `/api/clientes/{id}`
2. Verificar respuesta 400
**Resultado Esperado:** Error de validación de email
**Resultado Obtenido:** Error 400 correcto
**Estado:** Aprobado

## Búsqueda y Filtrado

### CLI-011: Listar todos los clientes
**Objetivo:** Obtener lista paginada de clientes
**Precondiciones:** Múltiples clientes en BD
**Pasos:**
1. Enviar GET a `/api/clientes`
2. Verificar respuesta 200
3. Validar estructura paginada
**Resultado Esperado:** Lista paginada con total de registros
**Resultado Obtenido:** Paginación correcta (10 por página)
**Estado:** Aprobado

### CLI-012: Búsqueda por nombre
**Objetivo:** Filtrar clientes por nombre
**Datos de Entrada:** query: "Carlos"
**Pasos:**
1. Enviar GET a `/api/clientes?search=Carlos`
2. Verificar respuesta 200
3. Validar resultados coincidentes
**Resultado Esperado:** Solo clientes con "Carlos" en nombre
**Resultado Obtenido:** Filtro aplicado correctamente
**Estado:** Aprobado

### CLI-013: Búsqueda por email
**Objetivo:** Filtrar clientes por email
**Datos de Entrada:** query: "carlos@mail.com"
**Pasos:**
1. Enviar GET a `/api/clientes?search=carlos@mail.com`
2. Verificar respuesta 200
**Resultado Esperado:** Cliente específico encontrado
**Resultado Obtenido:** Búsqueda por email exitosa
**Estado:** Aprobado

### CLI-014: Búsqueda sin resultados
**Objetivo:** Manejar búsqueda sin coincidencias
**Datos de Entrada:** query: "zzzzzz"
**Pasos:**
1. Enviar GET a `/api/clientes?search=zzzzzz`
2. Verificar respuesta 200
**Resultado Esperado:** Lista vacía
**Resultado Obtenido:** Array vacío devuelto
**Estado:** Aprobado

### CLI-015: Paginación - página específica
**Objetivo:** Navegar páginas de resultados
**Datos de Entrada:** page: 2, limit: 5
**Pasos:**
1. Enviar GET a `/api/clientes?page=2&limit=5`
2. Verificar respuesta 200
3. Validar offset correcto
**Resultado Esperado:** Registros de la página 2
**Resultado Obtenido:** Paginación correcta
**Estado:** Aprobado

## Eliminación

### CLI-016: Eliminación de cliente sin reservas
**Objetivo:** Eliminar cliente que no tiene reservas
**Precondiciones:** Cliente sin reservas asociadas
**Pasos:**
1. Enviar DELETE a `/api/clientes/{id}`
2. Verificar respuesta 200
**Resultado Esperado:** Cliente eliminado lógicamente
**Resultado Obtenido:** Eliminación exitosa
**Estado:** Aprobado

### CLI-017: Eliminación de cliente con reservas
**Objetivo:** Bloquear eliminación si tiene reservas activas
**Precondiciones:** Cliente con reservas asociadas
**Pasos:**
1. Enviar DELETE a `/api/clientes/{id}`
2. Verificar respuesta 409
**Resultado Esperado:** Error "Cliente tiene reservas activas"
**Resultado Obtenido:** Error 409 correcto
**Estado:** Aprobado

### CLI-018: Eliminación de cliente inexistente
**Objetivo:** Manejar ID inválido
**Pasos:**
1. Enviar DELETE a `/api/clientes/{id-invalido}`
2. Verificar respuesta 404
**Resultado Esperado:** Error "Cliente no encontrado"
**Resultado Obtenido:** Error 404 correcto
**Estado:** Aprobado

## Historial del Cliente

### CLI-019: Obtener historial de reservas
**Objetivo:** Listar reservas de un cliente específico
**Precondiciones:** Cliente con reservas previas
**Pasos:**
1. Enviar GET a `/api/clientes/{id}/reservas`
2. Verificar respuesta 200
3. Validar estructura de reservas
**Resultado Esperado:** Lista de reservas del cliente
**Resultado Obtenido:** Historial correcto
**Estado:** Aprobado

### CLI-020: Historial de cliente sin reservas
**Objetivo:** Cliente nuevo sin actividad
**Pasos:**
1. Enviar GET a `/api/clientes/{id}/reservas`
2. Verificar respuesta 200
**Resultado Esperado:** Lista vacía
**Resultado Obtenido:** Array vacío
**Estado:** Aprobado

### CLI-021: Obtener detalle completo de cliente
**Objetivo:** Datos completos del cliente
**Pasos:**
1. Enviar GET a `/api/clientes/{id}`
2. Verificar respuesta 200
**Resultado Esperado:** Todos los campos del cliente
**Resultado Obtenido:** Detalle completo
**Estado:** Aprobado

### CLI-022: Historial de pagos del cliente
**Objetivo:** Listar pagos realizados
**Precondiciones:** Cliente con pagos registrados
**Pasos:**
1. Enviar GET a `/api/clientes/{id}/pagos`
2. Verificar respuesta 200
**Resultado Esperado:** Lista de pagos del cliente
**Resultado Obtenido:** Historial de pagos correcto
**Estado:** Aprobado

### CLI-023: Cliente inactivo - sin historial reciente
**Objetivo:** Filtrar por fecha en historial
**Datos de Entrada:** fechaDesde, fechaHasta
**Pasos:**
1. Enviar GET a `/api/clientes/{id}/reservas?fechaDesde=2025-01-01`
2. Verificar respuesta 200
**Resultado Esperado:** Reservas dentro del rango
**Resultado Obtenido:** Filtro por fecha aplicado
**Estado:** Aprobado

## Validaciones de Datos

### CLI-024: Teléfono con formato inválido
**Objetivo:** Validar formato de teléfono
**Datos de Entrada:** telefono: "abc"
**Pasos:**
1. Enviar POST a `/api/clientes`
2. Verificar respuesta 400
**Resultado Esperado:** Error de formato de teléfono
**Resultado Obtenido:** Error 400 correcto
**Estado:** Aprobado

### CLI-025: Documento con formato inválido
**Objetivo:** Validar formato de documento
**Datos de Entrada:** documento: "12"
**Pasos:**
1. Enviar POST a `/api/clientes`
2. Verificar respuesta 400
**Resultado Esperado:** Error de longitud de documento
**Resultado Obtenido:** Error 400 correcto
**Estado:** Aprobado

### CLI-026: Nombre con caracteres especiales
**Objetivo:** Validar caracteres permitidos en nombre
**Datos de Entrada:** nombre: "<script>alert('xss')</script>"
**Pasos:**
1. Enviar POST a `/api/clientes`
2. Verificar respuesta 400
**Resultado Esperado:** Error de validación, sanitización
**Resultado Obtenido:** Error 400 - caracteres no permitidos
**Estado:** Aprobado

### CLI-027: Longitud máxima de campos
**Objetivo:** Validar límite de caracteres
**Datos de Entrada:** nombre: string de 300 caracteres
**Pasos:**
1. Enviar POST a `/api/clientes`
2. Verificar respuesta 400
**Resultado Esperado:** Error de longitud máxima excedida
**Resultado Obtenido:** Error 400 correcto
**Estado:** Aprobado

### CLI-028: Campos opcionales omitidos
**Objetivo:** Crear cliente solo con obligatorios
**Datos de Entrada:** nombre, apellido, email, telefono, documento (sin direccion)
**Pasos:**
1. Enviar POST a `/api/clientes`
2. Verificar respuesta 201
**Resultado Esperado:** Cliente creado con campo opcional null
**Resultado Obtenido:** Creación exitosa, direccion=null
**Estado:** Aprobado

## Asignación Usuario-Cliente

### CLI-029: Asignar usuario a cliente
**Objetivo:** Vincular cuenta de usuario con cliente
**Datos de Entrada:** usuarioId: "{uuid}"
**Pasos:**
1. Enviar POST a `/api/clientes/{id}/usuario`
2. Verificar respuesta 200
3. Validar relación en BD
**Resultado Esperado:** Cliente vinculado al usuario
**Resultado Obtenido:** Asignación correcta
**Estado:** Aprobado

### CLI-030: Desvincular usuario de cliente
**Objetivo:** Remover vinculación
**Precondiciones:** Cliente con usuario asignado
**Pasos:**
1. Enviar DELETE a `/api/clientes/{id}/usuario`
2. Verificar respuesta 200
**Resultado Esperado:** Relación eliminada
**Resultado Obtenido:** Desvinculación exitosa
**Estado:** Aprobado

### CLI-031: Asignar usuario ya vinculado a otro cliente
**Objetivo:** Rechazar doble asignación
**Precondiciones:** Usuario ya vinculado a otro cliente
**Pasos:**
1. Enviar POST a `/api/clientes/{id2}/usuario`
2. Verificar respuesta 409
**Resultado Esperado:** Error "Usuario ya asignado"
**Resultado Obtenido:** Error 409 correcto
**Estado:** Aprobado

### CLI-032: Obtener cliente por usuario autenticado
**Objetivo:** Cliente autenticado obtiene sus datos
**Precondiciones:** Usuario autenticado vinculado a cliente
**Pasos:**
1. Enviar GET a `/api/clientes/mi-perfil`
2. Verificar respuesta 200
**Resultado Esperado:** Datos del cliente vinculado
**Resultado Obtenido:** Perfil de cliente devuelto
**Estado:** Aprobado

### CLI-033: Asignación con usuario inexistente
**Objetivo:** Validar existencia del usuario
**Datos de Entrada:** usuarioId inexistente
**Pasos:**
1. Enviar POST a `/api/clientes/{id}/usuario`
2. Verificar respuesta 404
**Resultado Esperado:** Error "Usuario no encontrado"
**Resultado Obtenido:** Error 404 correcto
**Estado:** Aprobado
