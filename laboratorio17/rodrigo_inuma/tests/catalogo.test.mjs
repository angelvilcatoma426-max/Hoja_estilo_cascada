import test from 'node:test';
import assert from 'node:assert/strict';
import { talleres, filtrarTalleres } from '../src/catalogo.js';

test('conserva los tres talleres originales de FrameworkLab', () => {
  assert.deepEqual(talleres.slice(0, 3).map((t) => t.titulo), [
    'Diseño responsivo', 'Componentes reutilizables', 'Acceso y mantenimiento'
  ]);
});

test('busca sin distinguir tildes ni mayúsculas', () => {
  assert.equal(filtrarTalleres(talleres, 'DISENO').length, 1);
});

test('combina búsqueda y nivel', () => {
  // Con el cuarto taller (Intermedio) la palabra «componentes» ya no es exclusiva
  // del taller Inicial, por eso se usa «reutilizables» para el caso vacío.
  assert.equal(filtrarTalleres(talleres, 'componentes', 'Inicial').length, 1);
  assert.equal(filtrarTalleres(talleres, 'reutilizables', 'Intermedio').length, 0);
});

test('un término inexistente produce lista vacía', () => {
  assert.deepEqual(filtrarTalleres(talleres, 'criptografía'), []);
});

test('reto: el cuarto taller aparece al buscar «auditoría»', () => {
  const encontrados = filtrarTalleres(talleres, 'auditoría');
  assert.equal(encontrados.length, 1);
  assert.equal(encontrados[0].titulo, 'Auditoría de componentes');
  assert.equal(encontrados[0].nivel, 'Intermedio');
  assert.equal(encontrados[0].duracion, '80 min');
  // También se encuentra sin tilde.
  assert.equal(filtrarTalleres(talleres, 'AUDITORIA').length, 1);
});
