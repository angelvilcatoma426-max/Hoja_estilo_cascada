# Laboratorio Semana 15 - Tailwind CSS para interfaces responsivas
**Estudiante:** Angel Vilcatoma
**Curso:** Hojas de Estilo en Cascada Avanzado - UTP (100000SI58)
**Navegador / versión / ancho:** ________

## Pruebas (C = cumple, F = falla, NC = no comprobado)
| Caso | Qué hacer y qué observar | Estado | Observación |
|---|---|---|---|
| P1 | 360, 800 y 1200 px: una, dos y tres columnas, sin scroll horizontal | NC | |
| P2 | 767/768 y 1023/1024 px: la rejilla cambia al cruzar cada umbral | NC | |
| P3 | Los enlaces de tarjeta llevan a su lectura | NC | |
| P4 | Tab al entrar: aparece "Saltar al contenido" y el foco va a main | NC | |
| P5 | Tab por los enlaces y abrir/cerrar "Criterios de entrega" con teclado; foco visible | NC | |
| P6 | Cambiar marca-700: el fondo en reposo se actualiza en todas las tarjetas | NC | |
| P7 | Movimiento reducido: el estado cambia sin transición | NC | |
| P8 | Zoom 200 %: todo legible y operable | NC | |

## Reto
Cuarto taller "Variables CSS y temas": título `taller-variables`, destino `tema-variables`.
A 800 px: 2 filas de 2. A 1200 px: 3 arriba y 1 abajo.

## Pregunta de cierre
Si tuviera que construir cinco páginas con la misma paleta y tarjetas diferentes, compartiría en el tema
(`@theme` en `entrada.css`) los colores: `--color-marca-700` genera `bg-marca-700`, y cambiar ese único valor
actualiza todas las páginas a la vez, igual que al probar #244d80 en este laboratorio. En cada página
mantendría la composición: el número de columnas (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`), el contenido
y el orden de las tarjetas, porque cada interfaz necesita su propia distribución mientras comparte identidad visual.
