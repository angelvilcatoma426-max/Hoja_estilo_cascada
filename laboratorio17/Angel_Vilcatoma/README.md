# FrameworkLab | Materialize (Semana 17)

**Estudiante:** Angel Vilcatoma
**Curso:** CSS Avanzado 2 / Hojas de Estilo en Cascada Avanzado · UTP · Unidad IV

Catálogo de talleres con Materialize 2.4.0: rejilla `row` + `col s12 m6 l4`, tarjetas, navegación lateral,
búsqueda tolerante a tildes, filtro por nivel, diálogo nativo `<dialog>`, mensajes de estado y tema claro/oscuro.
Incluye el **reto**: cuarta ficha «Auditoría de componentes».

## Instalación y uso
```bash
npm install        # genera package-lock.json y descarga Materialize y Vite
npm run dev        # copia Materialize a public/vendor y abre Vite
npm test           # pruebas de lógica (node:test)
npm run build      # genera dist/
npm run preview    # previsualiza dist/ (no abrir dist/index.html con file://)
```
Tras clonar el repositorio usa `npm ci`. No se entrega `node_modules/`.

## Reto: cuarto taller
- Ficha «Auditoría de componentes», nivel Intermedio, 80 min, agregada solo en `src/catalogo.js` (mismo patrón
  de datos); la vista, el filtro y el diálogo no duplican lógica.
- Nueva prueba automatizada: busca «auditoría» (y «AUDITORIA») y comprueba que aparece.
- Ajuste de las pruebas originales: como la ficha nueva es Intermedio y contiene «componentes», la prueba
  «combina búsqueda y nivel» usa ahora «reutilizables» para el caso vacío, y la prueba de continuidad compara
  las tres primeras fichas. Con el reto hay **5 pruebas** en lugar de 4.
- Resultado esperado: a 1280 px, 3 tarjetas arriba y 1 abajo; a 768 px, 2 filas de 2.

## Matriz de pruebas manuales (Pasa / Falla / No evaluado)
| ID | Prueba | Resultado esperado | Resultado | Evidencia |
|---|---|---|---|---|
| T01 | 360 px | Una tarjeta por fila; sin scroll horizontal | No evaluado | |
| T02 | 768 px | Dos tarjetas por fila | No evaluado | |
| T03 | 1280 px | Tres tarjetas por fila (la cuarta pasa a la segunda fila) | No evaluado | |
| T04 | Menú en móvil | El panel se abre y permite navegar/cerrar | No evaluado | |
| T05 | Tab desde el inicio | Enlace de salto y foco identificable | No evaluado | |
| T06 | Buscar DISENO | Encuentra «Diseño responsivo» | No evaluado | |
| T07 | Filtrar por Inicial | Solo «Componentes reutilizables» | No evaluado | |
| T08 | Término inexistente | Estado vacío; sin errores en consola | No evaluado | |
| T09 | Inscribirme + Escape | Cierra sin confirmar | No evaluado | |
| T10 | Inscribirme + Confirmar | Mensaje de demo; sin guardar datos | No evaluado | |
| T11 | Alternar tema | Texto, superficies y botones legibles | No evaluado | |
| T12 | Zoom 200 % | Sin pérdida de contenido; teclado operativo | No evaluado | |
| T13 | Movimiento reducido | Se usa sin animaciones | No evaluado | |
| T14 | npm test / npm run build | 5 pruebas verdes y dist/ generada | No evaluado | |

## Comparación de las cinco aproximaciones
| Enfoque | Fortaleza | Costo / precaución |
|---|---|---|
| CSS nativo | Control, peso mínimo, fundamentos | Desarrollar y mantener componentes propios |
| Bootstrap | Componentes y documentación consolidada | Interfaces demasiado uniformes si no se personaliza |
| Tailwind CSS | Utilidades coherentes y control granular | Densidad de clases y paso de compilación |
| Material Design 3 | Roles, tokens y comportamiento sistemáticos | No es un framework listo para copiar |
| Materialize | Rejilla, tarjetas y JS de componentes | Diferencias de API entre versiones, accesibilidad y peso |

## Decisión técnica
Para una app pequeña con HTML semántico y bajo peso, no adoptar un framework es razonable. Para un catálogo con
varios patrones de interacción, un framework de componentes reduce trabajo futuro, pero no resuelve por sí solo el
foco, el contraste ni los estados, que seguimos comprobando manualmente. En este laboratorio la lógica (datos y
filtro) está separada de la vista y del framework, por lo que se podría cambiar de biblioteca visual sin reescribirla.

## Reflexión
1. **Qué ofrece Materialize frente a CSS nativo:** rejilla de 12 columnas, tarjetas, botones, navegación lateral
   y toasts ya resueltos, sin escribirlos desde cero.
2. **Por qué no exime de comprobar accesibilidad:** el framework no garantiza contraste, foco visible ni semántica;
   dependen del HTML y de las pruebas (por eso hay matriz de pruebas y revisión manual).
3. **Ventaja del diálogo nativo:** `showModal()` da modalidad, gestión del foco y cierre con Escape sin construir un
   focus trap con divs.
4. **Función pura:** `filtrarTalleres()` no toca el DOM, así que se prueba sin navegador y agregar un taller solo
   exige añadir un objeto al arreglo.
5. **Cuándo elegir cada uno:** CSS propio para páginas pequeñas; Bootstrap para equipos que necesitan componentes
   documentados rápido; Tailwind cuando se quiere control fino con compilación; Materialize para un estilo
   inspirado en Material con poco JS; M3 cuando se busca un sistema de tokens.

## Limitaciones
- El catálogo se genera con JavaScript: sin JS no se muestra (limitación consciente del ejercicio).
- La inscripción es solo una demostración: no envía ni guarda datos.
