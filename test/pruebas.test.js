'use strict';
/* Pruebas de Gestión fincas. Se pasan antes de cada subida: node --test --test-reporter=spec test/*.test.js
   Todos los nombres, precios y cantidades son inventados: el repositorio es público. */
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { servidor, pagina, guardar, guardado, cerrar, pruebasComunes } = require('./comun.js');

const DIR = path.join(__dirname, '..'), BASE = 'stock-fincas';
const LISTA = "typeof state !== 'undefined' && !!state && !!document.querySelector('#view').children.length";

/* Abono: 10 uds a 10 € de partida + 10 compradas a 20 € (precio medio 15 €) − 4 gastadas = 16 uds, 240 € */
const datos = () => ({
  v: 8, settings: { campana: 2026, lastBackup: new Date().toISOString() },
  productos: [{ id: 'p1', nombre: 'Abono Prueba', categoria: 'Fertilizantes', q0: 10, v0: 100 }, { id: 'p2', nombre: 'Fito Prueba', categoria: 'Fitosanitarios', q0: 2, v0: 50 }],
  entradas: [{ id: 'e1', ts: 1, fecha: '2026-02-01', producto: 'p1', cantidad: 10, importe: 200 }],
  movs: [
    { id: 's1', ts: 2, fecha: '2026-03-01', campana: 2026, categoria: 'Gasto', tipo: 'Fertilizantes', tipo2: '', finca: 'F1', desc: 'Abono Prueba', producto: 'p1', cantidad: 4, precio: 15, importe: 60 },
    { id: 's2', ts: 3, fecha: '2026-03-02', campana: 2026, categoria: 'Tarea', tipo: 'Poda', tipo2: 'Contratado', finca: 'F2', desc: 'Poda de prueba', producto: null, cantidad: 8, precio: 12.5, importe: 100 },
    { id: 's3', ts: 4, fecha: '2026-02-20', campana: 2025, categoria: 'Ingreso', tipo: 'Cosecha', tipo2: '', finca: 'F1', desc: 'Liquidación de prueba', producto: null, cantidad: 0, precio: 0, importe: 1234.5 },
    { id: 's4', ts: 5, fecha: '2026-03-03', campana: 2026, categoria: 'Gasto', tipo: 'Fitosanitarios', tipo2: '', finca: 'F1', desc: 'Fito Prueba', producto: 'p2', cantidad: 0.5, precio: 25, importe: 12.5, trat: 't1' },
  ],
  fincas: [{ code: 'F1', name: 'Finca Uno' }, { code: 'F2', name: 'Finca Dos' }],
  mxPend: [],
  tareas: [{ id: 'g1', ts: 6, titulo: 'Tarea de prueba', tipo: 'Labrar', tipo2: 'Con maquinaria', finca: 'F1', prioridad: 'Alta', limite: '2026-04-05', horas: 2, estado: 'Pendiente', pct: 0, nota: '' }],
  hechas: [{ id: 'g0', titulo: 'Hecha de prueba', tipo: 'Poda', tipo2: 'Contratado', finca: 'F2', prioridad: 'Media', limite: '2026-03-08', horas: 8, creada: '2026-02-25', hecha: '2026-03-02', reales: 8, estado: 'Pendiente', nota: '' }],
  notas: [{ id: 'n1', ts: 7, titulo: 'Nota de prueba', texto: 'Texto inventado', finca: 'F1', fijada: true }],
  trats: [{ id: 't1', ts: 8, receta: null, fecha: '2026-03-03', campana: 2026, finca: 'F1', fincaNom: 'Finca Uno', cultivos: ['Limonero'], ha: 1, tipo: 'Fitosanitario', problema: 'Plaga de prueba', caldo: 1000, equipo: 'Atomizador', aplicador: 'Aplicador de prueba', justif: '', plazo: '21 días', eficacia: 'Buena', hora: '', bbch: '', obs: '',
    prods: [{ nombre: 'Fito Prueba', pid: 'p2', dv: '500', du: 'ml', ud: 'L', cant: 0.5, reg: 'ES-00000000', ma: 'Materia de prueba', nofito: false, mov: 's4' }] }],
  recetas: {}, prodRec: {},
});

pruebasComunes(test, { dir: DIR, lista: LISTA, sembrar: (p, url) => guardar(p, url, BASE, { state: datos() }) });

/* Abre la app con unos datos guardados y pasa la prueba; al final comprueba que no hubo errores */
const con = (d, fn) => async () => {
  const s = await servidor(DIR), p = await pagina();
  try {
    await guardar(p, s.url, BASE, { state: d });
    await p.goto(s.url); await p.waitForFunction(LISTA);
    await fn(p, s);
    assert.deepEqual(p.errores, []);
  } finally { await p.context().close(); await s.parar(); }
};
const sinGuardar = (p) => p.evaluate(() => saveChain);

test('lee los datos guardados sin cambiar nada', con(datos(), async (p) => {
  const d = await guardado(p, BASE, 'state'), o = datos();
  o.settings.lastBackup = d.settings.lastBackup;
  assert.deepEqual(d, o);
}));

/* Datos como los de la primera versión: sin fincas, tareas, notas ni tratamientos, y con los tipos sin tilde */
const v1 = (() => {
  const { settings, productos, entradas, movs } = datos();
  const m = (id, tipo, desc, categoria) => ({ id, ts: 9, fecha: '2026-01-05', campana: 2026, categoria, tipo, tipo2: '', finca: 'LN', desc, producto: null, cantidad: 1, precio: 10, importe: 10 });
  return { v: 1, settings, productos, entradas, movs: [movs[0], m('a1', 'Fumigacion', 'Fumigacion', 'Tarea'), m('a2', 'Subvencion', 'Texto propio', 'Ingreso'), m('a3', 'Otros', 'Seguro Francis', 'Gasto'), m('a4', 'Otros', 'Otra cosa', 'Gasto')] };
})();
test('pasa los datos de la primera versión a la actual sin perder nada', con(v1, async (p) => {
  const d = await guardado(p, BASE, 'state');
  assert.equal(d.v, 8);
  for (const k of ['settings', 'productos', 'entradas']) assert.deepEqual(d[k], v1[k]);
  assert.deepEqual(d.movs.map((m) => [m.id, m.tipo, m.desc]), [['s1', 'Fertilizantes', 'Abono Prueba'], ['a1', 'Fumigación', 'Fumigación'], ['a2', 'Subvención', 'Texto propio'], ['a3', 'Seguro', 'Seguro Francis'], ['a4', 'Otros', 'Otra cosa']]);
  assert.deepEqual(d.movs.map((m) => m.importe), v1.movs.map((m) => m.importe));
  for (const k of ['mxPend', 'tareas', 'hechas', 'notas', 'trats']) assert.deepEqual(d[k], [], k);
  assert.ok(d.fincas.some((f) => f.code === 'LN'));
}));

test('stock, precio medio y valor total', con(datos(), async (p) => {
  const r = await p.evaluate(() => { const m = computeStock(), a = m.get('p1'), b = m.get('p2'); return { a: [a.q, a.v, a.avg], b: [b.q, b.v, b.avg], t: totalValor(m) }; });
  assert.deepEqual(r, { a: [16, 240, 15], b: [1.5, 37.5, 25], t: 277.5 });
}));

test('el precio de una salida queda fijado aunque después se compre más caro', con(datos(), async (p) => {
  const r = await p.evaluate(() => {
    commit((c) => { c.entradas.push({ id: 'e2', ts: 9, fecha: '2026-04-01', producto: 'p1', cantidad: 16, importe: 480 }); });
    return { s1: state.movs[0].importe, avg: computeStock().get('p1').avg };
  });
  assert.deepEqual(r, { s1: 60, avg: 22.5 }); // (240 + 480) ÷ 32
}));

test('no deja sacar más de lo que hay ni borrar una entrada ya gastada', con(datos(), async (p) => {
  const r = await p.evaluate(() => {
    const antes = JSON.stringify(state);
    const sacar = commit((c) => { c.movs.push({ ...c.movs[0], id: 'sx', cantidad: 16.01 }); });
    const gastar = commit((c) => { c.movs.push({ ...c.movs[0], id: 'sy', cantidad: 16, importe: 240 }); });
    const borrar = commit((c) => { c.entradas = []; });
    const dejado = commit((c) => { c.movs = c.movs.filter((m) => m.id !== 'sy'); });
    return { sacar, gastar, borrar, dejado, igual: JSON.stringify(state) === antes };
  });
  assert.deepEqual(r, { sacar: false, gastar: true, borrar: false, dejado: true, igual: true });
}));

test('la exportación respeta el orden de columnas del Excel', con(datos(), async (p) => {
  const r = await p.evaluate(() => ({ cab: EXPORT_HEADER, filas: exportRows(state.movs) }));
  assert.deepEqual(r.cab, ['Fecha', 'Descripción', 'Campaña', 'Categoria', 'Tipo', 'Tipo 2', 'Finca', 'Cantidad', 'Precio', 'Importe']);
  assert.deepEqual(r.filas, [
    ['20/02/2026', 'Liquidación de prueba', 2025, 'Ingreso', 'Cosecha', '', 'Finca Uno', '0', '0', '1234,5'],
    ['01/03/2026', 'Abono Prueba', 2026, 'Gasto', 'Fertilizantes', '', 'Finca Uno', '4', '15', '60'],
    ['02/03/2026', 'Poda de prueba', 2026, 'Tarea', 'Poda', 'Contratado', 'Finca Dos', '8', '12,5', '100'],
    ['03/03/2026', 'Fito Prueba', 2026, 'Gasto', 'Fitosanitarios', '', 'Finca Uno', '0,5', '25', '12,5'],
  ]);
}));

test('dosis por 1000 L, plazo de seguridad y total ÷ cantidad', con(datos(), async (p) => {
  const r = await p.evaluate(() => ({
    ml: cantidadDe('1500', '200', 'ml'), g: cantidadDe('2000', '150', 'g'), L: cantidadDe('1000', '2,5', 'L'), kg: cantidadDe('500', '3', 'kg'), sin: Number.isNaN(cantidadDe('', '3', 'kg')),
    plazo: [plazoDias('21 días'), plazoDias('n.p.'), finPlazo({ plazo: '30', fecha: '2026-02-15' })],
    total: readAmounts({ cantidad: '3', precio: '', importe: '10', edited: 'importe' }), neg: !!readAmounts({ cantidad: '-3', precio: '1', importe: '', edited: 'precio' }).error,
    libre: readAmountsLibre({ cantidad: '', precio: '', importe: '1.234,50', edited: 'importe' }),
  }));
  assert.deepEqual([r.ml, r.g, r.L, r.kg, r.sin], [0.3, 0.3, 2.5, 1.5, true]);
  assert.deepEqual(r.plazo, [21, null, '2026-03-17']);
  assert.deepEqual(r.total, { cantidad: 3, precio: 10 / 3, importe: 10 }); assert.ok(r.neg);
  assert.deepEqual(r.libre, { cantidad: 0, precio: 0, importe: 1234.5 });
}));

/* Copia de la app Ventas, inventada: una venta a las fincas propias con dos líneas y otra a un cliente */
const ventas = () => ({
  clientes: [{ id: 'c1', nombre: 'Cliente Uno', propio: false }, { id: 'c9', nombre: 'Fincas Propias', propio: true }],
  productos: [{ id: 'x1', nombre: 'Abono Prueba 25 kg' }, { id: 'x2', nombre: 'Fito Prueba' }],
  pedidos: [
    { id: 'o1', fecha: '2026-04-10', cli: 'c9', lineas: [{ k: 'l1', prod: 'x1', cant: 5, precio: 21 }, { k: 'l2', prod: 'x2', cant: 1, precio: 30 }, { k: 'l3', prod: null, txt: 'Portes', cant: 1, precio: 9 }] },
    { id: 'o2', fecha: '2026-04-11', cli: 'c1', lineas: [{ k: 'l1', prod: 'x1', cant: 7, precio: 25 }] },
    { id: 'o3', fecha: '2025-12-01', cli: 'c9', lineas: [{ k: 'l1', prod: 'x1', cant: 9, precio: 25 }] },
  ],
});
test('las ventas a mis fincas entran solas: sin duplicar, y siguen los cambios y los borrados', con({ ...datos(), settings: { ...datos().settings, ventasDesde: '2026-01-01' }, entradas: [...datos().entradas, { id: 'mano', ts: 9, fecha: '2026-04-08', producto: 'p2', cantidad: 1, importe: 30 }] }, async (p) => {
  const pasar = (vs) => p.evaluate((v) => {
    const plan = planVentasFincas(state, v), n = Object.fromEntries(Object.entries(plan).map(([k, x]) => [k, x.length]));
    commit((c) => { aplicarVentasFincas(c, plan); });
    return { n, ent: state.entradas.map((e) => [e.id === 'mano' || e.id === 'e1' ? e.id : 'auto', e.vk || '', e.producto, e.cantidad, e.importe]), q: computeStock().get('p1').q };
  }, vs);
  const nada = { nuevas: 0, enlazar: 0, cambiadas: 0, borradas: 0, sinProd: 0 };
  const e1 = ['e1', '', 'p1', 10, 200], mano = ['mano', 'o1|l2', 'p2', 1, 30];
  const vs = ventas();
  assert.deepEqual(await pasar(vs), { n: { ...nada, nuevas: 1, enlazar: 1 }, ent: [e1, mano, ['auto', 'o1|l1', 'p1', 5, 105]], q: 21 });
  assert.deepEqual((await pasar(vs)).n, nada); // la segunda vez no entra nada
  vs.pedidos[0].lineas[0].cant = 6;
  assert.deepEqual(await pasar(vs), { n: { ...nada, cambiadas: 1 }, ent: [e1, mano, ['auto', 'o1|l1', 'p1', 6, 126]], q: 22 });
  vs.pedidos[0].lineas.shift();
  assert.deepEqual(await pasar(vs), { n: { ...nada, borradas: 1 }, ent: [e1, mano], q: 16 });
}));

test('todas las pestañas y los ajustes abren con datos', con(datos(), async (p) => {
  await p.evaluate(() => { ui.salMes = ui.entMes = 'todos'; ui.tratMes = '2026-03'; });
  const debe = { stock: 'Abono Prueba', entradas: 'Abono Prueba', organizacion: 'Tarea de prueba', tratamientos: 'Plaga de prueba', salidas: 'Poda de prueba', buscar: '' };
  for (const [t, x] of Object.entries(debe)) {
    await p.click(`.tab[data-tab="${t}"]`);
    const txt = await p.innerText('body');
    assert.ok(txt.includes(x), `en ${t} no sale «${x}»`);
    assert.ok(!/NaN|undefined|\[object/.test(txt), `en ${t} sale un dato roto: ${(txt.match(/.*(NaN|undefined|\[object).*/) || [])[0]}`);
  }
  await p.click('#btnSettings');
  assert.match(await p.innerText('.sheet-body'), /Histórico del Excel/);
}));

test('anotar una salida como se hace en el móvil, y sigue ahí al volver a abrir', con(datos(), async (p) => {
  await p.click('.tab[data-tab="salidas"]'); await p.click('#fab');
  await p.selectOption('#mPr', 'p1');
  assert.equal(await p.inputValue('#aP'), '15');
  await p.click('[data-k="finca"] [data-v="F2"]');
  await p.fill('#aQ', '17'); await p.click('#mSave'); // hay 16: no debe dejar
  assert.equal(await p.evaluate(() => state.movs.length), 4);
  await p.fill('#aQ', '6'); await p.click('#mSave');
  await p.waitForFunction(() => state.movs.length === 5);
  await sinGuardar(p); await p.reload(); await p.waitForFunction(LISTA);
  const r = await p.evaluate(() => { const { finca, tipo, producto, cantidad, precio, importe } = state.movs[4]; return { finca, tipo, producto, cantidad, precio, importe, q: computeStock().get('p1').q }; });
  assert.deepEqual(r, { finca: 'F2', tipo: 'Fertilizantes', producto: 'p1', cantidad: 6, precio: 15, importe: 90, q: 10 });
}));

test('la copia en fichero se puede restaurar entera, y un fichero que no es se rechaza', con(datos(), async (p) => {
  const copia = await p.evaluate(() => backupJSON()), orig = JSON.parse(copia).state;
  await p.evaluate(() => commit((c) => { c.movs = []; c.trats = []; }));
  p.on('dialog', (d) => d.accept());
  await p.click('#btnSettings');
  await p.setInputFiles('#sRs', { name: 'otra.json', mimeType: 'application/json', buffer: Buffer.from('{"state":{"pedidos":[]}}') });
  await p.waitForFunction(() => /no es una copia/.test(document.querySelector('#toast').textContent));
  assert.equal(await p.evaluate(() => state.productos.length), 2);
  await p.setInputFiles('#sRs', { name: 'copia.json', mimeType: 'application/json', buffer: Buffer.from(copia) });
  await p.waitForFunction(() => state.movs.length === 4);
  await sinGuardar(p);
  assert.deepEqual(await guardado(p, BASE, 'state'), orig);
}));

test('lo que se manda a la hoja de Google lleva todas las líneas y el estado completo', con(datos(), async (p) => {
  const r = await p.evaluate(() => { const x = syncPayload(); return { n: [x.tabla, x.entradas, x.stock, x.tareasTabla, x.hechasTabla, x.tratTabla].map((t) => t.length), total: x.total, igual: x.estado === JSON.stringify(state) }; });
  assert.deepEqual(r, { n: [4, 1, 2, 1, 1, 1], total: 277.5, igual: true });
}));

test.after(cerrar);

test('la lista oficial reconoce los nombres de siempre, y cada nombre oficial se lee como él mismo', con(datos(), async (p) => {
  const r = await p.evaluate(() => ({
    c: ['Pomelo', 'Limonero Verna', 'Nectarino', 'OV', 'Albaricoqueros y Melocotoneros', 'Limonero, Toronja, pomelo'].map((x) => NOM.eppos('cultivo', x)),
    p: [['Piojo blanco y ácaros', 'Limonero'], ['Cribado / Monilia / Barrenillo', 'Almendro'], ['Glifodes', 'Olivo'], ['Algo inventado', '']].map(([x, c]) => NOM.eppos('plaga', x, c)),
    mal: ['cultivo', 'plaga'].flatMap((t) => NOM.lista(t).filter((e) => NOM.oficial(t, e.nombre) !== e.nombre).map((e) => e.nombre)),
    n: [NOM.lista('cultivo').length, NOM.lista('plaga').length],
  }));
  assert.deepEqual(r.c, ['CIDPA', 'CIDLI', 'PRNPS', 'OLVEU', 'PRNAR; PRNPS', 'CIDLI; CIDPA']);
  assert.deepEqual(r.p, ['ASPDNE; 1ACARO', 'STIGCA; 1MONIG; SCOLAM', 'PALPUN', '']);
  assert.deepEqual(r.mal, []); assert.deepEqual(r.n, [491, 1395]);
}));

test('un tratamiento a mano se guarda con los nombres oficiales, y así llega a la hoja', con(datos(), async (p) => {
  await p.click('.tab[data-tab="tratamientos"]'); await p.click('#fab');
  await p.click('#rTi [data-v="Fitosanitario"]'); await p.click('#rFi [data-v="F1"]');
  await p.click('#rCu [aria-pressed="true"]'); await p.click('#rCu [data-otro]');
  await p.fill('[data-bus="c"]', 'pomelo'); await p.press('[data-bus="c"]', 'Enter');
  for (const x of ['piojo bl', 'EUTEOR']) { await p.fill('[data-bus="p"]', x); await p.press('[data-bus="p"]', 'Enter'); }
  await p.fill('#rHa', '1'); await p.selectOption('.lin [data-c="pid"]', 'p2'); await p.fill('.lin [data-c="cant"]', '0,2');
  await p.selectOption('.lin [data-c="prob"]', { index: 1 }); await p.click('#rOk');
  assert.match(await p.innerText('#toast'), /Ningún producto va contra «Ácaro oriental»/);
  await p.selectOption('.lin [data-c="prob"]', ''); await p.click('#rOk');
  await p.waitForFunction(() => state.trats.length === 2);
  const f = await p.evaluate(() => { const t = state.trats.find((x) => x.id !== 't1'); return tratTabla().find((r) => r[26] === t.id); });
  assert.deepEqual([f[3], f[6], f.length], ['Toronja, pomelo', 'Piojo blanco, Aspidiotus nerii; Ácaro oriental, Eutetranychus orientalis', 27]);
}));

test('una receta con un nombre que no está en la lista no se guarda hasta elegirlo', con(datos(), async (p) => {
  await p.evaluate(() => openTratForm({ receta: { id: 'r1', fecha: '2026-03-01', fin: null, finNom: '', cultivo: 'Almendros', problema: 'Monilia y cosa rara', plazo: '', cond: '', obs: '', prods: [{ nombre: 'Fito Prueba', dv: '100', du: 'ml', mid: null }] } }));
  await p.fill('#rFe', '2026-03-05'); await p.click('#rFi [data-v="F2"]'); await p.fill('#rHa', '1'); await p.fill('#rCd', '1000'); await p.click('#rOk');
  assert.match(await p.innerText('#toast'), /«cosa rara» no está en la lista oficial/);
  await p.fill('[data-bus="p"]', 'cribado'); await p.press('[data-bus="p"]', 'Enter'); await p.click('#rOk');
  await p.waitForFunction(() => state.trats.length === 2);
  assert.deepEqual(await p.evaluate(() => { const t = state.trats.find((x) => x.id !== 't1'); return [t.cultivos, t.problema]; }), [['Almendro'], 'Monilia, Monilinia spp.; Cribado, perdigonado, Wilsonomyces carpophilus']);
}));

/* Copia inventada de Asesor: nº en la receta, nº solo en el catálogo, y un corrector marcado como «no» fitosanitario */
const asesor = () => ({
  clientes: [{ id: 'c1', mid: 'm1' }, { id: 'c2', mid: 'm2' }],
  productos: [{ nombre: 'Fito Prueba', mid: 'x2', reg: 'ES-00000009', ma: 'Otra' }, { nombre: 'Fito Dos', reg: 'ES-00000002', ma: 'Materia dos' }, { nombre: 'Corrector Prueba', reg: 'no' }],
  trat: [{ id: 'r1', cli: 'c1', fecha: '2026-03-01', cultivo: 'Limonero', problema: 'Cribado', prods: [
    { nombre: 'Fito Prueba', dv: '100', du: 'ml', reg: 'ES-00000001', ma: 'Materia uno' }, { nombre: 'Fito Dos', dv: '100', du: 'ml' }, { nombre: 'Corrector Prueba', dv: '50', du: 'ml' }, { nombre: 'Sin Datos', dv: '1', du: 'L' }] },
  { id: 'r2', cli: 'c2', fecha: '2026-03-01', prods: [] }],
});
const campo = (i, c) => `.lin >> nth=${i} >> [data-c="${c}"]`;
const lineas = (p) => p.$$eval('.lin', (xs) => xs.map((x) => { const v = (c) => x.querySelector(`[data-c="${c}"]`)?.value ?? null; return [v('reg'), v('ma')]; }));

test('al confirmar, el nº de registro y la materia activa llegan de la receta de Asesor', con({ ...datos(), trats: [] }, async (p) => {
  const n = await p.evaluate((s) => { as.recetas = recetasPropias(s, 'm1'); openTratForm({ receta: as.recetas[0] }); return as.recetas.length; }, asesor());
  assert.equal(n, 1);
  assert.deepEqual(await lineas(p), [['ES-00000001', 'Materia uno'], ['ES-00000002', 'Materia dos'], [null, null], ['', '']]);
  // Al elegir el producto del stock no se pierden, y lo escrito a mano es lo que se guarda
  await p.selectOption(campo(0, 'pid'), '__sin'); await p.selectOption(campo(0, 'pid'), 'p2');
  for (const i of [1, 2, 3]) await p.selectOption(campo(i, 'pid'), '__sin');
  assert.deepEqual(await lineas(p), [['ES-00000001', 'Materia uno'], ['ES-00000002', 'Materia dos'], [null, null], ['', '']]);
  await p.fill(campo(1, 'reg'), 'ES-00000077');
  await p.fill('#rFe', '2026-03-05'); await p.click('#rFi [data-v="F2"]'); await p.fill('#rHa', '1'); await p.fill('#rCd', '1000'); await p.click('#rOk');
  await p.waitForFunction(() => state.trats.length === 1);
  assert.deepEqual(await p.evaluate(() => state.trats[0].prods.map((l) => [l.reg, l.nofito])), [['ES-00000001', false], ['ES-00000077', false], ['', true], ['', false]]);
}));

test('el nº que ya pusiste a un producto manda sobre el de la receta', con(datos(), async (p) => {
  await p.evaluate((s) => { as.recetas = recetasPropias(s, 'm1'); openTratForm({ receta: as.recetas[0] }); }, asesor());
  assert.deepEqual((await lineas(p))[0], ['ES-00000000', 'Materia de prueba']);
}));

const sinNum = () => { const d = datos(), t = d.trats[0]; t.receta = 'r1'; t.prods[0].reg = ''; t.prods[0].ma = 'La mía'; return d; };
test('un tratamiento ya confirmado sin nº propone el de su receta y conserva lo escrito', con(sinNum(), async (p) => {
  await p.evaluate((s) => { as.recetas = recetasPropias(s, 'm1'); openTratForm({ orig: state.trats[0] }); }, asesor());
  assert.deepEqual(await lineas(p), [['ES-00000001', 'La mía']]);
  assert.equal(await p.evaluate(() => state.trats[0].prods[0].reg), '');
}));

test('las recetas guardadas sin nº se vuelven a leer sin esperar los 15 minutos', con(datos(), async (p) => {
  const r = await p.evaluate(async (s) => {
    state.settings.tratDesde = '2026-01-01'; let n = 0;
    midPropio = () => 'm1'; postScript = async () => { n++; return { ok: true, estado: JSON.stringify(s) }; };
    as = { ...as, url: 'https://x.invalid', clave: 'k', recetas: [], lastFetch: new Date().toISOString() };
    await refreshAsesor({ auto: true }); const a = n; await refreshAsesor({ auto: true }); return [a, n, as.recetas[0].prods[0].reg];
  }, asesor());
  assert.deepEqual(r, [1, 1, 'ES-00000001']);
}));

test('la concentración llega de Asesor y completa lo que ya estaba sin ella, sin cambiar otra materia escrita a mano', con(sinNum(), async (p) => {
  const r = await p.evaluate((s) => {
    s.trat[0].prods[0].ma = 'Materia uno 38%'; as.recetas = recetasPropias(s, 'm1');
    const l = state.trats[0].prods[0]; l.reg = 'ES-00000001'; const v = [];
    for (const ma of ['Materia uno', 'La mía', '']) { l.ma = ma; openTratForm({ orig: state.trats[0] }); v.push(document.querySelector('.lin [data-c="ma"]').value); closeSheet(); }
    l.ma = 'Materia uno'; openTratForm({ receta: as.recetas[0] }); v.push(document.querySelector('.lin [data-c="ma"]').value);
    return [...v, maCompleta('A + B', 'A 5% + B 0,5%'), maCompleta('Cobre', 'Cobre metal 5%')];
  }, asesor());
  assert.deepEqual(r, ['Materia uno 38%', 'La mía', 'Materia uno 38%', 'Materia uno 38%', 'A 5% + B 0,5%', 'Cobre']);
}));
