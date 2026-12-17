# SIMP — Sistema de Inventario de Materia Prima

Prototipo funcional de una aplicación web para **Bacam Urban Food** (sucursales **Carcelén**, **Eloy Alfaro** y **Valle de los Chillos**). Reemplaza las hojas impresas de conteo con una hoja digital para los cajeros y una conciliación automática del inventario contra el Excel del sistema de facturación (POS).

**Alcance de esta entrega:** Sprints 0, 1, 2 y 3 (`RF001`, `RF002`, `RF003`, `RF005`, `RF009`, `RF010`) + Conteo Manual + Conciliación Excel POS.

---

## Índice

- [Qué resuelve](#qué-resuelve)
- [Módulos y funcionalidades](#módulos-y-funcionalidades)
- [Roles y permisos](#roles-y-permisos)
- [Arquitectura](#arquitectura)
- [Patrones de diseño](#patrones-de-diseño)
- [Tecnologías](#tecnologías)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Cómo ejecutar](#cómo-ejecutar)
- [Credenciales de prueba](#credenciales-de-prueba)
- [API principal](#api-principal)
- [Documentación](#documentación)
- [Fuera de alcance](#fuera-de-alcance)

---

## Qué resuelve

En Bacam Urban Food el inventario físico de cada turno se cuenta a mano y las ventas salen del sistema de facturación (POS). El SIMP une esos dos datos:

1. El **cajero** registra el conteo físico en una hoja digital que respeta el formato de la hoja física (paquetes + unidades, porciones de papas a gramos, canastas, líquidos, transacciones de apps de entrega, novedades).
2. El **administrador** carga el Excel `.xls` / `.xlsx` exportado del POS y el sistema calcula el **Conteo Físico** y la **Diferencia** (`Conteo Físico - Cantidad Base`) con un semáforo visual y exportación del archivo con las columnas calculadas.

> **POS**: *punto de venta*, el sistema de facturación del restaurante. Su exporte tiene la estructura `Sucursal | Servicio | Descripción | Categoria | Valor | Unidad | Cantidad Base | Unidad Base` (por ejemplo `INVENTARIO 13 DICIEMBRE 2026Original.xls`).

---

## Módulos y funcionalidades

### Seguridad, usuarios y auditoría (RF009)
- Inicio de sesión con usuario y contraseña.
- Bloqueo automático de la cuenta tras **3 intentos fallidos** durante **15 minutos**; el administrador puede desbloquearla.
- Gestión de usuarios: alta, cambio de rol (`ADMIN` / `CAJERO`), sucursal y estado.
- **Bitácora inmutable** de accesos: login, intento fallido, bloqueo, desbloqueo y cambio de rol con fecha y hora.

### Hoja digital de Conteo Manual (RF010)
- Cabecera: fecha, sucursal, turno (`MAÑANA` / `NOCHE`), momento (`APERTURA`, `CAMBIO_TURNO`, `CIERRE`) y encargados (cajero y cocina).
- Entrada por presentación:
  - **Paquetes + unidades sueltas (`P + U`)**: pan de hamburguesa, pan de hotdog, queso americano, salchichas.
  - **Paquetes + botellas (`P + B`)**: bebidas en botella.
  - **Porciones de papas a gramos**: `papas combo`, `pollo`, `grande` y `paquete` convertidas a gramos para comparar con `Papas fritas congeladas` del POS.
  - **Canastas** (`PEQ` / `GR`), **líquidos** (ají, mayonesa en litros) y **gramos** (cebolla, cool).
  - Columnas `INGRESAR` y `EGRESAR` por producto.
- Bloque de turno: `PEDIDOS YA`, `UBER`, `RAPPI`, `TRANSFERENCIAS LOCAL`, `CONSUMOS`, `TOTAL` automático y `DIFERENCIA CON CUADRE`; campos de `NOVEDADES`, `TAXI` y `ALMUERZO`.
- **Sellado inmutable** del conteo con fecha, hora y responsable.

### Conciliación Excel POS vs Conteo Manual (solo administrador)
- Carga de archivos `.xls` / `.xlsx` exportados del POS.
- **Mapeo editable** entre ítems del conteo manual y nombres `Servicio` del POS (permite sumar variantes de papas, etc.).
- Cálculo automático de columnas:
  - **Conteo Físico (Real)**: consolidado desde el conteo manual en la unidad base del POS.
  - **Diferencia**: `Conteo Físico - Cantidad Base`.
- **Semáforo**: verde = cuadrado (`0`), amarillo = sobrante (`> 0`), rojo = faltante (`< 0`).
- **Exportación `.xlsx`** con las columnas calculadas incluidas.

### Catálogo maestro de materias primas (RF001)
- CRUD con SKU único, categoría, unidad de medida, stock mínimo (`>= 0`), modo de conteo y unidades por paquete.
- Búsqueda por SKU o nombre.
- Baja lógica (`activo = false`) sin perder historial.
- Auditoría automática de creación, modificación e inactivación (quién y qué cambió).

### Unidades de medida (RF002)
- Registro, edición de nombre y abreviatura únicos, listado con conteo de insumos vinculados.
- No se puede inactivar una unidad usada por materias primas activas o compras vigentes.

### Categorías de inventario (RF003)
- Registro, edición, tarjetas con conteo dinámico de insumos asociados.
- Inactivación bloqueada si la categoría tiene insumos activos.

### Compras y Kardex (RF005)
- Registro de órdenes de compra con validación de **RUC ecuatoriano de 13 dígitos**, proveedor, sucursal, insumos, cantidades y costos.
- Recepción: sube el stock por sucursal y registra la entrada en el **Kardex**.
- Anulación con motivo obligatorio; si ya se recibió, revierte el stock sin permitir saldos negativos.

---

## Roles y permisos

| Rol | Acceso |
| :--- | :--- |
| `CAJERO` | Solo su hoja de **Conteo Manual** y sellado de turno. Recibe `403` en rutas administrativas y de Excel POS. |
| `ADMIN` | Todo: catálogos, compras/Kardex, usuarios/auditoría, carga y conciliación Excel POS, y también el conteo. |

El control se aplica en el backend con `requireAuth` y `requireRole('ADMIN')`; el frontend solo muestra las pantallas permitidas.

---

## Arquitectura

```
Frontend (Vite + TypeScript + HTML/CSS)   →   Backend (Node.js + Express + TypeScript)
        src/views/*.ts                          server/index.ts (rutas REST /api)
                                                            │
                                                            ▼
                                        Patrones de diseño (server/patterns/*)
                                                            │
                                                            ▼
                                        IDatabaseAdapter → LocalJsonDatabase
                                        (data/simp-db.json, transaccional)
                                        [migrable a PostgreSQL / Supabase / Firestore]
```

- **Persistencia desacoplada**: toda la lógica pasa por la interfaz `IDatabaseAdapter`. La implementación actual es `LocalJsonDatabase` sobre `data/simp-db.json`; el archivo `.env.example` ya define las variables para conectar una base en la nube.
- **Procesamiento Excel**: `xlsx` (SheetJS) lee el POS y exporta el resultado con las columnas calculadas.
- **Autenticación**: sesiones en memoria con token enviado por el cliente; los usuarios y la bitácora viven en la base.
- **RBAC**: middleware de rol por ruta.

---

## Patrones de diseño

> **GoF** = *Gang of Four*, el libro clásico de 1994 que recopila los patrones de diseño orientados a objetos (Decorator, Facade, Composite, etc.).

| Caso de uso | Requisitos | Patrón | Archivo | Por qué ahí |
| :--- | :--- | :--- | :--- | :--- |
| Gestionar productos | RF001.1–RF001.4 | **Decorator** | `server/patterns/productoDecorator.ts` | Añade auditoría (quién y qué cambió) sin modificar el servicio base. `ProductoAuditoriaDecorator` envuelve a `ProductoServiceBase` con la misma interfaz `IProductoService`. |
| Gestionar unidades de medida | RF002.1–RF002.4 | **Facade** | `server/patterns/unidadFacade.ts` | Una sola llamada coordina validaciones entre colecciones (productos activos y compras vigentes) antes de inactivar. |
| Gestionar categorías | RF003.1–RF003.4 | **Composite** | `server/patterns/categoriaComposite.ts` | Trata un producto hoja (`ProductoHoja`) y un grupo de categoría (`CategoriaGrupo`) igual. `listarProductos()` reúne los productos de toda la jerarquía. |
| Gestionar compras | RF005.1–RF005.4 | **Facade** | `server/patterns/compraFacade.ts` | `GestionComprasFacade` simplifica el ciclo completo: registrar, recibir (stock + Kardex) y anular (reverso controlado). |
| Administrar sistema | RF009.1–RF009.4 | **Facade** | `server/patterns/adminSistemaFacade.ts` | `AdminSistemaFacade` unifica login, intentos fallidos/bloqueo, roles y bitácora en una interfaz. |
| Registrar estado físico | RF010.1–RF010.3 | **Composite** | `server/patterns/conteoComposite.ts` | `ConteoTurnoGrupo` agrupa `LineaConteoHoja` y ejecuta `validar()` en cada línea, consolidando todos los errores y sellando el conteo. |

**Conciliación Excel POS**: no tiene un patrón GoF asignado. Es un flujo único de carga, mapeo, cálculo y exportación en rutas directas de `server/index.ts`, sin variaciones ni coordinación entre colecciones; aplicar un patrón solo añadiría indirección.

Detalle completo con extractos de código en [`INFORME_PATRONES_DISENO_SIMP.md`](./INFORME_PATRONES_DISENO_SIMP.md).

---

## Tecnologías

- **Frontend**: TypeScript, HTML5, CSS3, Vite 6.
- **Backend**: Node.js, Express 4, TypeScript, `tsx` (desarrollo) y `tsc` (compilación).
- **Excel**: `xlsx` (SheetJS).
- **Subida de archivos**: `multer`.
- **Persistencia**: JSON local transaccional (adaptador desacoplado).
- **Build**: `tsc --noEmit` + `tsc -p tsconfig.server.json` + `vite build`.

---

## Estructura del proyecto

```
├── server/
│   ├── index.ts                  # Rutas REST /api y instanciación de servicios
│   ├── db.ts                     # IDatabaseAdapter + LocalJsonDatabase
│   ├── seed.ts                   # Datos iniciales (sucursales, productos, usuarios)
│   ├── types.ts                  # Tipos del dominio
│   └── patterns/
│       ├── productoDecorator.ts  # Decorator (RF001)
│       ├── unidadFacade.ts       # Facade (RF002)
│       ├── categoriaComposite.ts # Composite (RF003)
│       ├── compraFacade.ts       # Facade (RF005)
│       ├── adminSistemaFacade.ts # Facade (RF009)
│       └── conteoComposite.ts    # Composite (RF010)
├── src/
│   ├── main.ts                   # Entrada del frontend y enrutado por vista
│   ├── api.ts                    # Cliente HTTP hacia /api
│   ├── types.ts                  # Tipos compartidos del cliente
│   ├── styles.css                # Estilos
│   └── views/
│       ├── conteoManualView.ts   # Hoja digital del cajero
│       └── adminViews.ts         # Paneles administrativos y Excel POS
├── data/simp-db.json             # Base local (se crea/ignora en git)
├── .env.example                  # Variables de entorno
├── vite.config.ts                # Proxy /api → http://localhost:3001
├── DOCUMENTO_UNIFICADO_SIMP.pdf  # Documento unificado del sistema
├── ARQUITECTURA_Y_CAMBIOS_SIMP.md
├── INFORME_PATRONES_DISENO_SIMP.md
└── DOCUMENTO_SISTEMA_CLIENTE_SIMP.md
```

---

## Cómo ejecutar

Requisitos: **Node.js 18+** y npm.

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar backend (Express :3001) y frontend (Vite :5173)
npm run dev
```

Abrir `http://localhost:5173`.

Otros comandos:

```bash
npm run build   # Verifica tipos y compila cliente + servidor
npm start       # Ejecuta la versión compilada (dist-server/index.js)
```

Configuración opcional: copiar `.env.example` a `.env` y ajustar `PORT` o `DB_PROVIDER`.

> Los archivos de `data/` están en `.gitignore`. Al primer arranque, `server/seed.ts` crea la base local con los datos iniciales.

---

## Credenciales de prueba

| Rol | Usuario | Contraseña |
| :--- | :--- | :--- |
| Administrador | `admin` | `123` |
| Cajero Carcelén | `cajero.carcelen` | `123` |
| Cajero Eloy Alfaro | `cajero.eloy` | `123` |
| Cajero Valle de los Chillos | `cajero.valle` | `123` |

---

## API principal

Todas las rutas (excepto el login) requieren sesión. Las rutas administrativas exigen rol `ADMIN`.

| Método y ruta | Descripción |
| :--- | :--- |
| `POST /api/auth/login` | Inicio de sesión |
| `POST /api/auth/logout` | Cierre de sesión |
| `GET /api/auth/me` | Usuario de la sesión actual |
| `GET/POST/PUT /api/admin/usuarios` | Gestión de usuarios y roles |
| `GET /api/conteos/plantilla` | Plantilla de materias primas para el conteo |
| `GET/POST /api/conteos` | Listar y guardar conteos manuales |
| `POST /api/conteos/:id/sellar` | Sellar un conteo (inmutable) |
| `GET/POST/PUT /api/productos` | Catálogo de materias primas |
| `GET/POST/PUT /api/unidades` | Unidades de medida |
| `GET/POST/PUT /api/categorias` | Categorías de inventario |
| `GET/POST /api/compras` | Listar y registrar órdenes de compra |
| `POST /api/compras/:id/recibir` | Recibir orden (stock + Kardex) |
| `POST /api/compras/:id/anular` | Anular orden con motivo |
| `GET/POST /api/excel/mapeos`, `DELETE /api/excel/mapeos/:id` | Mapeo editable conteo manual ↔ POS |
| `POST /api/excel/procesar` | Procesar Excel POS y calcular diferencias |
| `GET /api/excel/export/:id` | Descargar `.xlsx` con columnas calculadas |

---

## Documentación

- [`DOCUMENTO_UNIFICADO_SIMP.pdf`](./DOCUMENTO_UNIFICADO_SIMP.pdf) — documento unificado: sistema, módulos, arquitectura y patrones.
- [`DOCUMENTO_SISTEMA_CLIENTE_SIMP.md`](./DOCUMENTO_SISTEMA_CLIENTE_SIMP.md) — explicación funcional orientada al cliente.
- [`ARQUITECTURA_Y_CAMBIOS_SIMP.md`](./ARQUITECTURA_Y_CAMBIOS_SIMP.md) — arquitectura, alcance y bitácora de cambios.
- [`INFORME_PATRONES_DISENO_SIMP.md`](./INFORME_PATRONES_DISENO_SIMP.md) — patrones de diseño con extractos de código.

---

## Fuera de alcance

Requisitos de sprints posteriores no implementados en este prototipo: `RF004` (consolidación periódica), `RF006` (alertas de stock bajo), `RF007` (consulta de existencias para cajeros), `RF008` (reportes PDF formales), `RF011` (novedades/mermas tipificadas), `RF012` (comparación automática entre turnos) y `RF013` (explosión de recetas). La migración a base de datos en la nube queda preparada por `IDatabaseAdapter` y `.env.example`.
