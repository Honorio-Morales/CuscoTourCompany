# Módulo: Autenticación (33 Casos)

## Registro de Usuario

### AUT-001: Registro exitoso con datos válidos
**Objetivo:** Verificar que un usuario puede registrarse con datos correctos
**Precondiciones:** Base de datos vacía, servidor operativo
**Datos de Entrada:** email: "nuevo@test.com", password: "Pass123456", nombre: "Juan", apellido: "Perez", documento: "12345678", telefono: "999888777"
**Pasos:**
1. Enviar POST a `/api/auth/register` con datos válidos
2. Verificar respuesta 201
3. Verificar que el usuario existe en BD
**Resultado Esperado:** Usuario creado, token JWT generado
**Resultado Obtenido:** Usuario creado correctamente, token devuelto
**Estado:** Aprobado

### AUT-002: Registro con email duplicado
**Objetivo:** Rechazar registro con email existente
**Precondiciones:** Usuario "test@test.com" ya registrado
**Datos de Entrada:** email: "test@test.com", password: "Pass123456"
**Pasos:**
1. Enviar POST a `/api/auth/register` con email ya registrado
2. Verificar respuesta 409
**Resultado Esperado:** Mensaje "El email ya está registrado"
**Resultado Obtenido:** Error 409 con mensaje correcto
**Estado:** Aprobado

### AUT-003: Registro con contraseña débil
**Objetivo:** Rechazar contraseña que no cumple requisitos
**Datos de Entrada:** email: "test2@test.com", password: "123"
**Pasos:**
1. Enviar POST a `/api/auth/register`
2. Verificar respuesta 400
**Resultado Esperado:** Error de validación, mínimo 8 caracteres
**Resultado Obtenido:** Error 400 con detalle de validación
**Estado:** Aprobado

### AUT-004: Registro con email inválido
**Objetivo:** Rechazar formato de email incorrecto
**Datos de Entrada:** email: "no-es-un-email", password: "Pass123456"
**Pasos:**
1. Enviar POST a `/api/auth/register`
2. Verificar respuesta 400
**Resultado Esperado:** Error de formato de email
**Resultado Obtenido:** Error 400 - "Email inválido"
**Estado:** Aprobado

### AUT-005: Registro con campos obligatorios faltantes
**Objetivo:** Validar que todos los campos requeridos están presentes
**Datos de Entrada:** email: "test@test.com" (sin password)
**Pasos:**
1. Enviar POST a `/api/auth/register` con cuerpo incompleto
2. Verificar respuesta 400
**Resultado Esperado:** Error de validación de campos requeridos
**Resultado Obtenido:** Error 400 con lista de campos faltantes
**Estado:** Aprobado

## Inicio de Sesión

### AUT-006: Login exitoso con credenciales válidas
**Objetivo:** Verificar login correcto
**Precondiciones:** Usuario activo registrado
**Datos de Entrada:** email: "admin@sirgt.com", password: "Admin123456"
**Pasos:**
1. Enviar POST a `/api/auth/login`
2. Verificar respuesta 200
3. Validar estructura del token JWT
**Resultado Esperado:** Access token + refresh token devueltos
**Resultado Obtenido:** Tokens generados correctamente
**Estado:** Aprobado

### AUT-007: Login con contraseña incorrecta
**Objetivo:** Rechazar contraseña errónea
**Datos de Entrada:** email: "admin@sirgt.com", password: "wrongpass"
**Pasos:**
1. Enviar POST a `/api/auth/login`
2. Verificar respuesta 401
**Resultado Esperado:** Error "Credenciales inválidas"
**Resultado Obtenido:** Error 401 correcto
**Estado:** Aprobado

### AUT-008: Login con usuario inactivo
**Objetivo:** Rechazar login de usuario desactivado
**Precondiciones:** Usuario con activo=false en BD
**Datos de Entrada:** email: "inactivo@test.com", password: "Pass123456"
**Pasos:**
1. Enviar POST a `/api/auth/login`
2. Verificar respuesta 403
**Resultado Esperado:** Error "Cuenta desactivada"
**Resultado Obtenido:** Error 403 - cuenta desactivada
**Estado:** Aprobado

### AUT-009: Login con email no registrado
**Objetivo:** Rechazar email inexistente
**Datos de Entrada:** email: "noexiste@test.com", password: "Pass123456"
**Pasos:**
1. Enviar POST a `/api/auth/login`
2. Verificar respuesta 401
**Resultado Esperado:** Error "Credenciales inválidas"
**Resultado Obtenido:** Error 401 correcto (no revela existencia)
**Estado:** Aprobado

### AUT-010: Login con MFA habilitado
**Objetivo:** Verificar flujo MFA en login
**Precondiciones:** Usuario con MFA habilitado
**Datos de Entrada:** email: "mfa@test.com", password: "Pass123456", codigo: "123456"
**Pasos:**
1. Enviar POST a `/api/auth/login`
2. Verificar respuesta 200 con flag mfaRequired
**Resultado Esperado:** Respuesta indica que se requiere código MFA
**Resultado Obtenido:** Flag mfaRequired=true en respuesta
**Estado:** Aprobado

## Tokens JWT

### AUT-011: Acceso a ruta protegida con token válido
**Objetivo:** Verificar acceso con token correcto
**Precondiciones:** Usuario autenticado
**Datos de Entrada:** Header: Authorization Bearer {token}
**Pasos:**
1. Obtener token de login
2. Enviar GET a `/api/auth/profile` con token
3. Verificar respuesta 200
**Resultado Esperado:** Datos del usuario devueltos
**Resultado Obtenido:** Perfil devuelto correctamente
**Estado:** Aprobado

### AUT-012: Acceso sin token
**Objetivo:** Rechazar petición sin autenticación
**Pasos:**
1. Enviar GET a `/api/auth/profile` sin header
2. Verificar respuesta 401
**Resultado Esperado:** Error "Token no proporcionado"
**Resultado Obtenido:** Error 401 correcto
**Estado:** Aprobado

### AUT-013: Acceso con token expirado
**Objetivo:** Rechazar token vencido
**Precondiciones:** Token expirado (modificar tiempo)
**Pasos:**
1. Enviar GET a `/api/auth/profile` con token expirado
2. Verificar respuesta 401
**Resultado Esperado:** Error "Token expirado"
**Resultado Obtenido:** Error 401 con mensaje de expiración
**Estado:** Aprobado

### AUT-014: Refresh token exitoso
**Objetivo:** Renovar access token con refresh token
**Precondiciones:** Refresh token válido
**Datos de Entrada:** refreshToken en body
**Pasos:**
1. Enviar POST a `/api/auth/refresh-token`
2. Verificar respuesta 200
3. Validar nuevo access token
**Resultado Esperado:** Nuevo access token generado
**Resultado Obtenido:** Token renovado correctamente
**Estado:** Aprobado

### AUT-015: Refresh token inválido
**Objetivo:** Rechazar refresh token corrupto
**Datos de Entrada:** refreshToken: "token-invalido"
**Pasos:**
1. Enviar POST a `/api/auth/refresh-token`
2. Verificar respuesta 401
**Resultado Esperado:** Error "Refresh token inválido"
**Resultado Obtenido:** Error 401 correcto
**Estado:** Aprobado

## MFA

### AUT-016: Habilitar MFA
**Objetivo:** Activar autenticación de dos factores
**Precondiciones:** Usuario autenticado
**Pasos:**
1. Enviar POST a `/api/auth/mfa/enable`
2. Verificar respuesta 200
3. Validar QR y secret devueltos
**Resultado Esperado:** Secret generado, QR disponible
**Resultado Obtenido:** QR y secret generados correctamente
**Estado:** Aprobado

### AUT-017: Verificar código MFA correcto
**Objetivo:** Validar código TOTP correcto
**Precondiciones:** MFA habilitado en usuario
**Datos de Entrada:** codigo: {TOTP válido}
**Pasos:**
1. Enviar POST a `/api/auth/mfa/verify`
2. Verificar respuesta 200
**Resultado Esperado:** Código validado, MFA activado
**Resultado Obtenido:** Verificación exitosa
**Estado:** Aprobado

### AUT-018: Verificar código MFA incorrecto
**Objetivo:** Rechazar código TOTP erróneo
**Datos de Entrada:** codigo: "000000"
**Pasos:**
1. Enviar POST a `/api/auth/mfa/verify`
2. Verificar respuesta 400
**Resultado Esperado:** Error "Código inválido"
**Resultado Obtenido:** Error 400 correcto
**Estado:** Aprobado

### AUT-019: Deshabilitar MFA
**Objetivo:** Desactivar autenticación de dos factores
**Precondiciones:** MFA habilitado
**Pasos:**
1. Enviar POST a `/api/auth/mfa/disable`
2. Verificar respuesta 200
**Resultado Esperado:** MFA desactivado en BD
**Resultado Obtenido:** MFA deshabilitado correctamente
**Estado:** Aprobado

### AUT-020: Login con MFA + código correcto
**Objetivo:** Flujo completo de login con MFA
**Precondiciones:** Usuario con MFA habilitado
**Pasos:**
1. Login con credenciales
2. Obtener flag mfaRequired
3. Enviar código MFA
4. Verificar acceso concedido
**Resultado Esperado:** Acceso exitoso tras validar MFA
**Resultado Obtenido:** Login completo con MFA
**Estado:** Aprobado

## Recuperación de Contraseña

### AUT-021: Solicitar restablecimiento de contraseña
**Objetivo:** Enviar email con token de recuperación
**Precondiciones:** Usuario registrado con email válido
**Datos de Entrada:** email: "admin@sirgt.com"
**Pasos:**
1. Enviar POST a `/api/auth/forgot-password`
2. Verificar respuesta 200
**Resultado Esperado:** Email enviado (o mensaje genérico)
**Resultado Obtenido:** Mensaje de confirmación devuelto
**Estado:** Aprobado

### AUT-022: Restablecer contraseña con token válido
**Objetivo:** Cambiar contraseña con token correcto
**Precondiciones:** Token de recuperación generado
**Datos de Entrada:** token: {token}, password: "NuevaPass789"
**Pasos:**
1. Enviar POST a `/api/auth/reset-password`
2. Verificar respuesta 200
3. Login con nueva contraseña
**Resultado Esperado:** Contraseña actualizada, login exitoso
**Resultado Obtenido:** Contraseña cambiada correctamente
**Estado:** Aprobado

### AUT-023: Restablecer con token expirado
**Objetivo:** Rechazar token de recuperación vencido
**Datos de Entrada:** token: "expirado", password: "NuevaPass789"
**Pasos:**
1. Enviar POST a `/api/auth/reset-password`
2. Verificar respuesta 400
**Resultado Esperado:** Error "Token inválido o expirado"
**Resultado Obtenido:** Error 400 correcto
**Estado:** Aprobado

### AUT-024: Restablecer con token inexistente
**Objetivo:** Rechazar token inválido
**Datos de Entrada:** token: "no-existe", password: "NuevaPass789"
**Pasos:**
1. Enviar POST a `/api/auth/reset-password`
2. Verificar respuesta 400
**Resultado Esperado:** Error "Token inválido"
**Resultado Obtenido:** Error 400 correcto
**Estado:** Aprobado

### AUT-025: Solicitar restablecimiento para email inexistente
**Objetivo:** No revelar si el email existe
**Datos de Entrada:** email: "noexiste@test.com"
**Pasos:**
1. Enviar POST a `/api/auth/forgot-password`
2. Verificar respuesta 200 (mensaje genérico)
**Resultado Esperado:** Mismo mensaje que para email existente
**Resultado Obtenido:** Respuesta genérica sin revelar existencia
**Estado:** Aprobado

## Cierre de Sesión

### AUT-026: Logout exitoso
**Objetivo:** Cerrar sesión correctamente
**Precondiciones:** Usuario autenticado
**Pasos:**
1. Enviar POST a `/api/auth/logout`
2. Verificar respuesta 200
**Resultado Esperado:** Sesión cerrada, token invalidado
**Resultado Obtenido:** Logout exitoso
**Estado:** Aprobado

### AUT-027: Logout sin sesión activa
**Objetivo:** Manejar logout sin token
**Pasos:**
1. Enviar POST a `/api/auth/logout` sin token
2. Verificar respuesta 401
**Resultado Esperado:** Error de autenticación
**Resultado Obtenido:** Error 401
**Estado:** Aprobado

### AUT-028: Acceso post-logout
**Objetivo:** Verificar que token ya no es válido tras logout
**Precondiciones:** Token de sesión cerrada
**Pasos:**
1. Realizar logout
2. Intentar acceso con token anterior
3. Verificar respuesta 401
**Resultado Esperado:** Token rechazado
**Resultado Obtenido:** Token invalidado correctamente
**Estado:** Aprobado

## Roles y Permisos

### AUT-029: Acceso de ADMIN a ruta restringida
**Objetivo:** Verificar que ADMIN puede acceder a rutas de administración
**Precondiciones:** Usuario con rol ADMINISTRADOR
**Pasos:**
1. Login como admin
2. Acceder a endpoint de administración
3. Verificar respuesta 200
**Resultado Esperado:** Acceso concedido
**Resultado Obtenido:** Admin accede correctamente
**Estado:** Aprobado

### AUT-030: Acceso de CLIENTE a ruta de admin
**Objetivo:** Bloquear acceso de clientes a rutas administrativas
**Precondiciones:** Usuario con rol CLIENTE
**Pasos:**
1. Login como cliente
2. Intentar acceder a endpoint de administración
3. Verificar respuesta 403
**Resultado Esperado:** Error "No autorizado"
**Resultado Obtenido:** Error 403 correcto
**Estado:** Aprobado

### AUT-031: Actualización de perfil propio
**Objetivo:** Usuario puede modificar su propio perfil
**Precondiciones:** Usuario autenticado
**Datos de Entrada:** nombre: "NuevoNombre"
**Pasos:**
1. Enviar PATCH a `/api/auth/profile`
2. Verificar respuesta 200
**Resultado Esperado:** Perfil actualizado
**Resultado Obtenido:** Actualización exitosa
**Estado:** Aprobado

### AUT-032: Cambio de contraseña con contraseña actual incorrecta
**Objetivo:** Rechazar cambio si contraseña actual no coincide
**Datos de Entrada:** passwordActual: "wrong", passwordNueva: "NewPass123"
**Pasos:**
1. Enviar POST a `/api/auth/change-password`
2. Verificar respuesta 400
**Resultado Esperado:** Error "Contraseña actual incorrecta"
**Resultado Obtenido:** Error 400 correcto
**Estado:** Aprobado

### AUT-033: Rate limiting en login
**Objetivo:** Bloquear intentos después de múltiples fallos
**Precondiciones:** Límite de intentos configurado
**Pasos:**
1. Enviar 5 login fallidos consecutivos
2. Enviar sexto intento
3. Verificar respuesta 429
**Resultado Esperado:** Error 429 Too Many Requests
**Resultado Obtenido:** Rate limit aplicado correctamente
**Estado:** Aprobado
