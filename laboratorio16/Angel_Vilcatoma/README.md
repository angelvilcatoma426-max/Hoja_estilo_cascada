# FrameworkLab | Material Design 3 (Semana 16)

**Estudiante:** Angel Vilcatoma
**Curso:** Hojas de Estilo en Cascada Avanzado · UTP · Unidad IV

Catálogo de talleres con Material Web (`@material/web`), tokens semánticos `--md-sys-color-*`,
búsqueda, diálogo de detalles, inscripción en memoria y tema claro/oscuro.
Incluye el **reto**: cuarto taller «Variables CSS y temas».

## Instalación, ejecución y compilación
```bash
npm install        # instala vite y @material/web (genera package-lock.json)
npm run dev        # servidor local de Vite (abrir la URL que muestra)
npm run build      # genera dist/ sin errores
```
Requiere Node.js y npm (`node --version`, `npm --version`). No se entrega `node_modules/`.

## Restricciones
- Las inscripciones se guardan solo en memoria (`Set`): al recargar la página se reinician.
  No hay API, autenticación ni persistencia; la persistencia queda fuera del alcance.
- `@material/web` está en modo de mantenimiento según su repositorio oficial.

## Decisiones de diseño
- Los colores viven como roles en `:root`; el modo oscuro solo redefine los roles en `:root[data-theme="dark"]`.
- El layout (Grid con `minmax(0, 1fr)`: 1, 2 y 3 columnas a 42rem y 62rem) es CSS propio: Material Web no lo resuelve.
- El movimiento de las tarjetas solo se aplica bajo `prefers-reduced-motion: no-preference`.

## Reto: cuarto taller «Variables CSS y temas»
La tarjeta participa en búsqueda, diálogo e inscripción igual que las otras (comparte `.tarjeta`, `.detalle`
e `.inscribir`) y los tres talleres originales no se modificaron.

Tokens documentados:
| Token | Tipo | Por qué lo elegí |
|---|---|---|
| `--md-sys-color-primary-container` | Semántico | Da el fondo de la cabecera y cambia solo en el tema oscuro; así la cabecera no necesita reglas propias por tema. |
| `--md-sys-color-surface-container` | Semántico | Fondo de todas las tarjetas, del estado y de las lecturas: un cambio actualiza las cuatro tarjetas a la vez. |
| `--md-filled-button-container-shape` | De componente | Redondea los botones «Inscribirme» (12px) sin escribir CSS sobre el interior del componente. |

**Reflexión sobre deuda técnica:** los tokens reducen la duplicación de colores, pero el proyecto depende de una
biblioteca en mantenimiento, de CSS propio para el layout y de comprobar a mano el contraste de cada par de roles.
Cada taller nuevo exige además repetir el HTML de la tarjeta y su lectura; con más talleres convendría generarlas
desde un arreglo de datos. La deuda aceptada es el riesgo de soporte de `@material/web`.

## Matriz de pruebas (Cumple / No cumple / No evaluado)
| ID | Acción / contexto | Criterio de aceptación | Resultado | Evidencia |
|---|---|---|---|---|
| T01 | 320–390 px | Una columna, legible, sin scroll horizontal | No evaluado | |
| T02 | 768 px | Dos columnas, sin superposición | No evaluado | |
| T03 | ≥ 1024 px | Tres columnas (con 4 talleres: 3 arriba y 1 abajo) | No evaluado | |
| T04 | Búsqueda «responsivo» | Se conserva «Diseño responsivo» | No evaluado | |
| T05 | Búsqueda «zzz» | Mensaje de ausencia; sin tarjetas | No evaluado | |
| T06 | «Ver detalles» | Diálogo con título y descripción | No evaluado | |
| T07 | Escape / Cerrar | Se cierra y el foco vuelve a un control lógico | No evaluado | |
| T08 | Dos clics «Inscribirme» | Un registro y botón deshabilitado | No evaluado | |
| T09 | Tema claro / oscuro | Cambian roles; sin texto invisible | No evaluado | |
| T10 | Solo teclado | Tab, Shift+Tab, Enter y foco visible | No evaluado | |
| T11 | Reduce motion | Sin desplazamiento hover | No evaluado | |
| T12 | `npm run build` | Genera `dist/` sin errores | No evaluado | |

## Matriz comparativa
| Dimensión | CSS nativo | Bootstrap | Tailwind CSS | Material 3 + Web |
|---|---|---|---|---|
| Forma de trabajo | Reglas propias | Clases/componentes | Utilidades | Tokens y componentes |
| Tema | Variables personalizadas | Variables y ajustes | Tema/utilidades | Roles semánticos |
| Responsive | Grid/Flex propio | Rejilla del framework | Variantes de utilidad | CSS propio + M3 |
| Dependencias | Mínimas | CSS/JS del framework | Compilación local | Paquete web components |
| Punto de atención | Mantenimiento manual | Sobrescrituras | Densidad de clases | Soporte de biblioteca |

**Decisión técnica:** para uniformar colores y estados en 30 pantallas elegiría tokens semánticos (Material 3 o
variables propias con la misma idea), porque un cambio de rol actualiza todo sin tocar cada selector. Si el proyecto
exige soporte a largo plazo, usaría los tokens con CSS propio o Tailwind en lugar de depender de `@material/web`,
que está en mantenimiento. La accesibilidad (orden del foco, contraste de cada par, textos de estado) sigue
dependiendo del equipo aunque se usen componentes preconstruidos.

## Propuesta para la semana 17
Reutilizar la estructura de tokens y la matriz de pruebas como base de consolidación, y generar las tarjetas desde datos.
