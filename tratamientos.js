'use strict';
/* Gestión fincas · pestaña «Tratamientos» (desde 3.0.0)
   Registro de fitosanitarios y herbicidas de mis fincas para el cuaderno de campo.
   - Las prescripciones de Asesor a mi nombre salen como «Por confirmar» (se leen de su script, acción «estado»).
   - Al confirmar (fecha, finca, caldo, cantidades) se guardan el tratamiento y las salidas de stock de todos sus
     productos en el mismo cambio. Cada salida lleva `trat` (id del tratamiento) y solo se cambia desde aquí.
   - También se anotan a mano (herbicidas y lo que no venga de Asesor).
   Usa las funciones de app.js (se carga antes, pero no ejecuta nada hasta que arranca la app). */

const TRAT_TIPOS = ['Fitosanitario', 'Herbicida'];
const CAT_FITO = ['Fitosanitarios', 'Herbicidas'];
const TRAT_PLAZO = 30;      // días que hay para tener el registro en formato electrónico
const TRAT_AVISO = 10;      // cuando quedan estos días o menos, sale en rojo
const EFICACIAS = ['Buena', 'Regular', 'Mala'];
const EFICACIA_DIAS = 10;   // la eficacia es dato obligatorio del cuaderno, pero se valora pasados unos días
/* Estados principales del BBCH, como en el Excel del cuaderno del Ministerio */
const BBCH = [[0, 'Semilla seca'], [10, 'Desarrollo inicial de hojas'], [20, 'Brote lateral visible'], [30, 'Crecimiento del tallo'], [40, 'Inicio del desarrollo de órganos vegetativos'], [50, 'Órganos florales visibles'], [60, 'Primeras flores abiertas'], [70, 'Primeros frutos visibles'], [80, 'Maduración'], [90, 'Producto cosechado']];
const JUSTIF = ['Umbral superado', 'Síntomas o daños', 'Preventivo', 'Prescripción del asesor'];

/* ---------- Conexión con Asesor (solo lectura) ----------
   En el móvil se guardan únicamente las prescripciones del cliente propio; nada de los demás clientes. */
let as = { url: '', clave: '', recetas: [], lastFetch: null, lastError: '' };
let asRunning = false;
const asOn = () => !!(as.url && as.clave && state && state.settings.tratDesde);
async function loadAs() { try { const s = await dbGet('asesor'); if (s) as = { ...as, ...s }; } catch (_) { /* nada */ } }
function saveAs() { dbSet('asesor', as).catch(() => {}); }

function midPropio() {
  if (!IX) return null;
  for (const c of IX.cli.values()) if (MX.esPropio(c)) return c.id;
  return null;
}
/* Nº de registro y materia activa de un producto de la receta; si la receta no los lleva, los de su ficha en Asesor.
   En Asesor el nº «no» quiere decir que no es un fitosanitario. */
function fichaAsesor(p, c) {
  const reg = String(p.reg || c.reg || '').trim(), mismo = !p.reg || p.reg === c.reg;
  if (MX.norm(reg) === 'no') return { reg: '', ma: '', no: true };
  return { reg, ma: String(p.ma || (mismo && c.ma) || '').trim(), no: false };
}
/* Estado de Asesor → mis prescripciones, con lo justo para confirmarlas. */
function recetasPropias(s, mid) {
  const mios = new Set(s.clientes.filter((c) => c.mid && c.mid === mid).map((c) => c.id));
  const cat = new Map((s.productos || []).map((p) => [MX.norm(p.nombre), p]));
  return s.trat.filter((t) => mios.has(t.cli)).map((t) => ({
    id: t.id, fecha: t.fecha, fin: t.fin || null, finNom: t.finNom || '', cultivo: t.cultivo || '', problema: t.problema || '', plazo: t.plazo || '', cond: t.cond || '', obs: t.obs || '',
    prods: (t.prods || []).filter((p) => p && String(p.nombre || '').trim()).map((p) => { const c = cat.get(MX.norm(p.nombre)) || {}; return { nombre: String(p.nombre).trim(), dv: String(p.dv ?? '').trim(), du: p.du || 'L', mid: c.mid || null, ...fichaAsesor(p, c) }; }),
  }));
}
async function leerAsesor(url = as.url, clave = as.clave) {
  const r = await postScript(url, clave, 'estado');
  if (!r.ok) throw new Error(r.error === 'clave' ? 'La clave no coincide con la del script de Asesor' : r.error === 'sin copia' ? 'La hoja de Asesor aún no tiene copia' : (r.error || 'No se pudo leer Asesor'));
  let s; try { s = JSON.parse(r.estado); } catch (_) { throw new Error('La copia de Asesor no es válida'); }
  if (!s || !Array.isArray(s.trat) || !Array.isArray(s.clientes)) throw new Error('Esa dirección no es la del script de Asesor');
  const mid = midPropio();
  if (!mid) throw new Error('Conecta antes los maestros: hacen falta para saber qué cliente eres tú');
  if (!s.clientes.some((c) => c.mid === mid)) throw new Error('En Asesor no hay ningún cliente enlazado con tu ficha del maestro');
  return recetasPropias(s, mid);
}
async function refreshAsesor({ auto = false, manual = false } = {}) {
  if (!asOn() || asRunning) return;
  if (!navigator.onLine) { if (manual) toast('Sin conexión: se comprobará al volver', true); return; }
  // `fichas`: lo guardado ya trae nº de registro y materia activa (desde 3.3.1); si no, se vuelve a leer sin esperar
  if (auto && as.fichas && as.lastFetch && Date.now() - new Date(as.lastFetch).getTime() < 15 * 60000) return;
  asRunning = true; renderAsLine();
  try {
    const antes = porConfirmar().length;
    as.recetas = await leerAsesor(); as.fichas = true; as.lastFetch = new Date().toISOString(); as.lastError = '';
    const n = porConfirmar().length;
    if (n > antes) toast(`Desde Asesor: ${n - antes} ${n - antes === 1 ? 'tratamiento' : 'tratamientos'} por confirmar`);
    else if (manual) toast('Nada nuevo en Asesor');
  } catch (e) { as.lastError = e.message || String(e); if (manual) toast(as.lastError, true); }
  finally {
    asRunning = false; saveAs(); renderAsLine(); pintarGlobo();
    if (ui.tab === 'tratamientos' && !sheetOpen) renderTratamientos();
  }
}

/* ---------- Nombres oficiales (nomenclatura.js) ----------
   El cultivo y la plaga se eligen de las listas del Ministerio. `problema` guarda los nombres oficiales separados por «;». */
const cultTxt = (t) => (t.cultivos || []).join('; ');
const plagas = (t) => NOM.separar('plaga', t.problema, cultTxt(t));
const plagaTxt = (x) => (x.e ? x.e.nombre : x.txt);
const plagaCorta = (t) => NOM.corto('plaga', t.problema, cultTxt(t));
const cultCorto = (t) => NOM.corto('cultivo', cultTxt(t));

/* ---------- Datos ---------- */
const catDe = (pid) => state.productos.find((p) => p.id === pid)?.categoria || '';
const nomLinea = (l) => (l.pid ? prodNombre(l.pid) : l.nombre);
/* ¿La línea es un fitosanitario? Correctores de pH, foliares y mojantes van en la mezcla, pero no llevan nº de registro. */
const lineaFito = (l) => (l.pid ? CAT_FITO.includes(catDe(l.pid)) : !l.nofito);
/* Fincas donde puedo tratar: las de la app y, solo para el registro, las del maestro a mi nombre que no están en la app. */
function fincasTrat() {
  const out = state.fincas.map((f) => ({ code: f.code, name: f.name, mid: f.mid || null, activa: f.activa !== false, soloReg: false }));
  const mid = midPropio();
  if (IX && mid) for (const f of IX.fin.values()) if (f.clienteId === mid && !esPropiaMx(f) && !out.some((x) => x.mid === f.id)) out.push({ code: 'mx:' + f.id, name: f.nombre, mid: f.id, activa: true, soloReg: true });
  return out;
}
const fincaTrat = (code) => fincasTrat().find((f) => f.code === code) || null;
const nomFincaTrat = (t) => fincaTrat(t.finca)?.name || t.fincaNom || t.finca;
function fichaFinca(code) { const f = fincaTrat(code); return f && f.mid && IX ? IX.fin.get(f.mid) || null : null; }
function fincaDeReceta(r) {
  if (r.fin) { const f = fincasTrat().find((x) => x.mid === r.fin); if (f) return f.code; }
  if (!r.finNom) return '';
  const k = MX.norm(r.finNom);
  const f = fincasTrat().find((x) => MX.norm(x.name) === k || (x.mid && IX && IX.fin.get(x.mid) && (IX.fin.get(x.mid).alias || []).some((a) => MX.norm(a) === k)));
  return f ? f.code : '';
}
const hechosDe = (rid) => state.trats.filter((t) => t.receta === rid);
/* Una prescripción sigue «por confirmar» hasta que se cierra: al confirmarla (si no queda finca) o al descartarla. */
function porConfirmar() {
  const desde = state.settings.tratDesde || '9999';
  return as.recetas.filter((r) => r.fecha >= desde && !state.recetas[r.id]).sort((a, b) => a.fecha.localeCompare(b.fecha));
}
function faltaEn(t) {
  const f = [];
  if (!t.problema) f.push(t.tipo === 'Herbicida' ? 'hierba' : 'plaga');
  else if (NOM.dudas('plaga', t.problema, cultTxt(t)).length) f.push(`nombre oficial de ${t.tipo === 'Herbicida' ? 'la hierba' : 'la plaga'}`);
  if (!(t.cultivos || []).length) f.push('cultivo');
  else if (NOM.dudas('cultivo', cultTxt(t)).length) f.push('nombre oficial del cultivo');
  if (!t.equipo) f.push('equipo');
  if (!t.aplicador) f.push('aplicador');
  const sinReg = t.prods.filter((l) => lineaFito(l) && !l.reg).length;
  if (sinReg) f.push(sinReg === 1 ? 'nº de registro' : `nº de registro de ${sinReg} productos`);
  if (!t.eficacia && t.prods.some(lineaFito) && diasPasados(t.fecha) >= EFICACIA_DIAS) f.push('valorar la eficacia');
  return f;
}
const diasPasados = (iso) => -diasHasta(iso);
const quedan = (t) => TRAT_PLAZO - diasPasados(t.fecha);
const porCompletar = () => state.trats.filter((t) => faltaEn(t).length).sort((a, b) => a.fecha.localeCompare(b.fecha));
/* Salidas de fitosanitarios o herbicidas anotadas en Actividad sin su tratamiento (agrupadas por día y finca). */
function salidasSueltas() {
  const desde = state.settings.tratDesde; if (!desde) return [];
  const g = new Map();
  for (const m of state.movs) {
    if (m.trat || m.hist || !m.producto || m.fecha < desde || !CAT_FITO.includes(m.tipo) || !(m.cantidad > 0)) continue;
    const k = m.fecha + '|' + m.finca; if (!g.has(k)) g.set(k, []); g.get(k).push(m);
  }
  return [...g.values()].sort((a, b) => a[0].fecha.localeCompare(b[0].fecha));
}
/* Plazo de seguridad en días: «30», «30 días» → 30; «NP» u otro texto → null. */
function plazoDias(s) { const m = /^\s*(\d+)/.exec(String(s || '')); return m ? Number(m[1]) : null; }
function finPlazo(t) { const d = plazoDias(t.plazo); return d ? sumarDias(t.fecha, d) : null; }

/* Dosis por 1000 L → cantidad en L o kg (la unidad en que se lleva el stock). */
function cantidadDe(caldo, dv, du) {
  const c = parseNum(caldo), d = parseNum(dv);
  if (!isFinite(c) || !isFinite(d) || c <= 0) return NaN;
  const k = MX.norm(du);
  return round((c / 1000) * d / (k === 'g' || k === 'ml' ? 1000 : 1), 4);
}
const unidadStock = (du) => { const k = MX.norm(du); return k === 'g' || k === 'kg' ? 'kg' : 'L'; };

/* Producto del stock para un nombre de Asesor: el que ya elegiste otra vez, su ficha del maestro, o el nombre. */
function enlaceProd(nombre, mid) {
  const mem = state.prodRec[MX.norm(nombre)];
  if (mem && (!mem.pid || state.productos.some((p) => p.id === mem.pid))) return { pid: mem.pid || '', visto: true, mem };
  let p = mid ? state.productos.find((x) => x.mid === mid) : null;
  if (!p) p = state.productos.find((x) => MX.norm(x.nombre) === MX.norm(nombre));
  if (!p && IX) { const r = MX.buscarProducto(IX, nombre); if (r) p = state.productos.find((x) => x.mid === r.p.id); }
  return p ? { pid: p.id, visto: true, mem: null } : { pid: '', visto: false, mem: null };
}
/* Nº de registro y materia activa que pusiste la última vez para ese producto. */
function ultimaFicha(pid, nombre) {
  const k = MX.norm(nombre);
  const c = [...state.trats].sort((a, b) => b.fecha.localeCompare(a.fecha) || b.ts - a.ts);
  for (const t of c) for (const l of t.prods) if ((pid ? l.pid === pid : !l.pid && MX.norm(l.nombre) === k) && (l.reg || l.ma)) return { reg: l.reg || '', ma: l.ma || '' };
  return { reg: '', ma: '' };
}

/* Lo que pusiste la última vez manda (es tu envase); lo que falte sale de la receta de Asesor (`rp`, su producto). */
/* La misma materia activa, pero con la concentración que manda Asesor («Abamectina» → «Abamectina 1,8%»). Si es otra, vale la tuya. */
function maCompleta(mia, suya) {
  const a = MX.norm(mia).split(' + '), b = MX.norm(suya).split(' + ');
  return !mia || (a.length === b.length && a.every((x, i) => b[i] === x || (b[i].startsWith(x + ' ') && /^[\d(]/.test(b[i].slice(x.length + 1))))) ? suya || '' : mia;
}
function fichaLinea(pid, nombre, rp) {
  const u = ultimaFicha(pid, nombre);
  if (!rp || (u.reg && u.reg !== rp.reg)) return u;
  return { reg: u.reg || rp.reg || '', ma: maCompleta(u.ma, rp.ma) || u.ma };
}
const prodReceta = (r, nombre) => (r && r.prods.find((p) => MX.norm(p.nombre) === MX.norm(nombre))) || null;

/* ---------- Pantalla ---------- */
function globoTrat() { return porConfirmar().length + porCompletar().length + salidasSueltas().length; }
function pintarGlobo() {
  const g = document.getElementById('globoTrat'); if (!g) return;
  const n = globoTrat(); g.textContent = n; g.hidden = !n;
}
function plazoTxt(t) {
  const q = quedan(t);
  if (q < 0) return `pasó el plazo hace ${-q} ${q === -1 ? 'día' : 'días'}`;
  return q === 0 ? 'el plazo acaba hoy' : `${q === 1 ? 'queda 1 día' : `quedan ${q} días`}`;
}
function renderTratamientos() {
  const pc = porConfirmar(), pf = porCompletar(), ss = salidasSueltas();
  const meses = [...new Set([ui.tratMes === 'todos' ? monthOf(todayISO()) : ui.tratMes, ...state.trats.map((t) => monthOf(t.fecha))])].sort().reverse();
  const hechos = state.trats.filter((t) => ui.tratMes === 'todos' || monthOf(t.fecha) === ui.tratMes).sort((a, b) => b.fecha.localeCompare(a.fecha) || b.ts - a.ts);
  const enPlazo = state.trats.filter((t) => { const f = finPlazo(t); return f && f > todayISO(); });
  const desc = as.recetas.filter((r) => state.recetas[r.id] === 'no');
  const urg = pf.filter((t) => quedan(t) <= TRAT_AVISO).length;
  const filaReceta = (r) => {
    const h = hechosDe(r.id);
    return `<li><button class="row trat-pc" data-rec="${esc(r.id)}">
      <div class="main"><div class="name">${esc(r.finNom || 'Sin finca')} · ${esc(r.cultivo || 'sin cultivo')}</div>
        <div class="sub">${esc(r.problema || '')}</div><div class="sub">${r.prods.map((p) => esc(p.nombre)).join(', ')}</div>
        ${h.length ? `<div class="sub"><span class="pill in">Ya hecho</span>${h.map((t) => esc(nomFincaTrat(t)) + ' ' + fmtDate(t.fecha).slice(0, 5)).join(', ')}</div>` : ''}</div>
      <div class="side"><div class="lim">${fmtDate(r.fecha).slice(0, 5)}</div><div class="sub">receta</div></div></button></li>`;
  };
  const filaTrat = (t, corta) => {
    const f = faltaEn(t), q = quedan(t), fp = finPlazo(t);
    return `<li><button class="row ${f.length ? (q <= TRAT_AVISO ? 'trat-urg' : 'trat-falta') : ''}" data-id="${esc(t.id)}">
      <div class="main"><div class="name">${esc(nomFincaTrat(t))}${t.cultivos.length ? ' · ' + esc(cultCorto(t)) : ''}</div>
        ${corta ? '' : `<div class="sub"><span class="pill ${t.tipo === 'Herbicida' ? 'task' : 'in'}">${t.tipo}</span>${esc(plagaCorta(t))}</div><div class="sub">${t.prods.map((l) => esc(nomLinea(l))).join(', ')}</div>`}
        ${f.length ? `<div class="sub"><b>Falta:</b> ${esc(f.join(', '))}</div>` : ''}
        ${!corta && fp && fp > todayISO() ? `<div class="sub">Plazo de seguridad hasta el ${fmtDate(fp)}</div>` : ''}</div>
      <div class="side"><div class="lim">${fmtDate(t.fecha).slice(0, 5)}</div><div class="sub ${f.length && q <= TRAT_AVISO ? 'neg' : ''}">${f.length ? plazoTxt(t) : '✓ completo'}</div></div></button></li>`;
  };
  $('#view').innerHTML = `
    ${state.settings.tratDesde ? '' : '<div class="notice"><b>Trae tus prescripciones de Asesor</b><p class="small">Conecta la app con Asesor una vez y saldrán aquí para confirmarlas. Mientras, puedes anotar tratamientos a mano.</p><button class="btn primary" id="trCon">Conectar con Asesor</button></div>'}
    <div class="summary"><span>Por confirmar <b>${pc.length}</b></span><span>Por completar <b${urg ? ' class="neg"' : ''}>${pf.length}</b></span>${enPlazo.length ? `<span>En plazo de seguridad <b>${enPlazo.length}</b></span>` : ''}</div>
    ${syncOn() && sync.tratSin && state.trats.length ? '<p class="hint warn" style="margin:0 4px 10px">La hoja de Google aún no recibe los tratamientos: falta pegar el script nuevo.</p>' : ''}
    ${as.lastError && asOn() ? `<p class="hint warn" style="margin:0 4px 10px">Asesor: ${esc(as.lastError)}</p>` : ''}
    ${pc.length ? `<div class="day sem">Por confirmar</div><ul class="list">${pc.map(filaReceta).join('')}</ul>` : ''}
    ${ss.length ? `<div class="day sem">Salidas sin tratamiento</div><ul class="list">${ss.map((g, i) => `<li><button class="row trat-falta" data-suelta="${i}"><div class="main"><div class="name">${esc(fincaByCode(g[0].finca)?.name ?? g[0].finca)}</div><div class="sub">${g.map((m) => esc(m.desc)).join(', ')}</div><div class="sub">Está en Actividad: ábrelo para completar el tratamiento</div></div><div class="side"><div class="lim">${fmtDate(g[0].fecha).slice(0, 5)}</div></div></button></li>`).join('')}</ul>` : ''}
    ${pf.length ? `<div class="day sem">Por completar</div><ul class="list">${pf.map((t) => filaTrat(t, true)).join('')}</ul>` : ''}
    <div class="day sem">Registrados</div>
    <div class="toolbar"><select id="trMes" class="grow" aria-label="Mes"><option value="todos">Todos los meses</option>${meses.map((mm) => `<option value="${mm}" ${mm === ui.tratMes ? 'selected' : ''}>${monthLabel(mm)}</option>`).join('')}</select></div>
    ${hechos.length ? `<ul class="list">${hechos.map((t) => filaTrat(t, false)).join('')}</ul>` : '<div class="empty">No hay tratamientos en este mes.</div>'}
    ${desc.length ? `<details class="more"><summary>Prescripciones descartadas (${desc.length})</summary><ul class="list">${desc.map((r) => `<li><button class="row dim" data-rest="${esc(r.id)}"><div class="main"><div class="name">${esc(r.finNom || 'Sin finca')} · ${esc(r.cultivo)}</div><div class="sub">${fmtDate(r.fecha)} · pulsa para recuperarla</div></div></button></li>`).join('')}</ul></details>` : ''}`;
  const con = $('#trCon'); if (con) con.onclick = openSettings;
  $('#trMes').onchange = (e) => { ui.tratMes = e.target.value; renderTratamientos(); };
  $('#view').onclick = (e) => {
    if (ui.tab !== 'tratamientos') return;
    const b = e.target.closest('.row'); if (!b) return;
    if (b.dataset.rec) { const r = as.recetas.find((x) => x.id === b.dataset.rec); if (r) openTratForm({ receta: r }); }
    else if (b.dataset.id) { const t = state.trats.find((x) => x.id === b.dataset.id); if (t) openTratForm({ orig: t }); }
    else if (b.dataset.suelta) openTratForm({ sueltas: ss[Number(b.dataset.suelta)] });
    else if (b.dataset.rest) { if (commit((c) => { delete c.recetas[b.dataset.rest]; })) toast('Vuelve a «Por confirmar»'); }
  };
}

/* ---------- Formulario: confirmar, editar, completar o anotar a mano ---------- */
let tratKey = 0;
function openTratForm({ orig = null, receta = null, sueltas = null, copia = null } = {}) {
  const nueva = () => ({ k: ++tratKey, nombre: '', pid: '', elegido: false, dv: '', du: 'L', ud: 'L', cant: '', manual: false, reg: '', ma: '', nofito: false, mov: null, prob: '' });
  const rec = receta || (orig && orig.receta && as.recetas.find((x) => x.id === orig.receta)) || null;
  const linea = (nombre, mid, dv, du) => {
    const e = enlaceProd(nombre, mid), rp = prodReceta(rec, nombre), u = fichaLinea(e.pid, nombre, rp);
    return { ...nueva(), nombre, pid: e.pid, elegido: e.visto, dv: dv || '', du: du || 'L', ud: unidadStock(du || 'L'), reg: u.reg, ma: u.ma, nofito: !!(e.mem ? e.mem.nofito : rp && rp.no) };
  };
  // Ya guardado sin nº de registro o sin concentración: se propone lo de su receta, sin tocar lo que esté escrito
  const completa = (l) => { const rp = lineaFito(l) && prodReceta(rec, l.nombre); return rp && rp.reg && (!l.reg || l.reg === rp.reg) ? { reg: rp.reg, ma: maCompleta(l.ma, rp.ma) || l.ma } : {}; };
  const deOrig = (t) => t.prods.map((l) => ({ ...nueva(), ...structuredClone(l), elegido: true, cant: fmtIn(l.cant, 4), manual: true, ...completa(l) }));
  const camp = String(state.settings.campana);
  let f;
  if (orig) f = { ...structuredClone(orig), campana: String(orig.campana), ha: fmtIn(orig.ha, 4), caldo: orig.caldo ? fmtIn(orig.caldo, 1) : '', prods: deOrig(orig) };
  else if (copia) f = { ...structuredClone(copia), id: null, receta: null, fecha: '', finca: '', cultivos: [], ha: '', caldo: '', campana: camp, eficacia: '', hora: '', bbch: '', prods: deOrig(copia).map((l) => ({ ...l, mov: null, cant: '', manual: false })) };
  else if (receta) {
    f = { fecha: '', campana: camp, finca: fincaDeReceta(receta), cultivos: receta.cultivo ? [receta.cultivo] : [], ha: '', tipo: 'Fitosanitario', problema: receta.problema, caldo: '', equipo: '', aplicador: '', justif: 'Prescripción del asesor', plazo: receta.plazo, eficacia: '', obs: '', receta: receta.id, prods: receta.prods.map((p) => linea(p.nombre, p.mid, p.dv, p.du)) };
    // Con los nombres de la lista; lo que ponía la receta sigue a la vista arriba
    f.cultivos = NOM.separar('cultivo', receta.cultivo).map((x) => (x.e ? x.e.nombre : x.txt));
    f.problema = NOM.oficial('plaga', receta.problema, receta.cultivo);
    if (f.finca && hechosDe(receta.id).some((t) => t.finca === f.finca)) f.finca = '';
    const cs = f.prods.map((l) => catDe(l.pid)); if (cs.includes('Herbicidas') && !cs.includes('Fitosanitarios')) f.tipo = 'Herbicida';
  } else if (sueltas) {
    f = { fecha: sueltas[0].fecha, campana: String(sueltas[0].campana), finca: sueltas[0].finca, cultivos: [], ha: '', tipo: sueltas.every((m) => m.tipo === 'Herbicidas') ? 'Herbicida' : 'Fitosanitario', problema: '', caldo: '', equipo: '', aplicador: '', justif: '', plazo: '', eficacia: '', obs: '', receta: null,
      prods: sueltas.map((m) => ({ ...linea(m.desc, null, '', 'L'), pid: m.producto, elegido: true, ...ultimaFicha(m.producto, m.desc), cant: fmtIn(m.cantidad, 4), manual: true, mov: m.id })) };
  } else f = { fecha: todayISO(), campana: camp, finca: '', cultivos: [], ha: '', tipo: ui.tratTipo || 'Herbicida', problema: '', caldo: '', equipo: '', aplicador: '', justif: '', plazo: '', eficacia: '', obs: '', receta: null, prods: [nueva()] };
  if (!orig) { // lo de la última vez: casi siempre el mismo equipo y aplicador
    const u = [...state.trats].filter((t) => t.tipo === f.tipo).sort((a, b) => b.ts - a.ts)[0];
    if (u) { f.equipo = f.equipo || u.equipo; f.aplicador = f.aplicador || u.aplicador; }
  }
  const isNew = !orig;
  // Una receta sin finca concreta puede hacerse en varias: se pregunta si queda alguna
  let quedaFinca = receta ? !fincaDeReceta(receta) : false;
  const movsPropios = new Map(state.movs.filter((m) => (orig && m.trat === orig.id) || (sueltas && sueltas.some((x) => x.id === m.id))).map((m) => [m.id, m]));

  const ponFinca = (code) => {
    f.finca = code;
    const x = fichaFinca(code), prev = state.trats.filter((t) => t.finca === code && t.id !== f.id).sort((a, b) => b.ts - a.ts)[0];
    f.ha = prev ? fmtIn(prev.ha, 4) : x && x.ha ? fmtIn(x.ha, 4) : '';
    if (!receta) f.cultivos = prev ? [...prev.cultivos] : x && (x.cultivos || []).length === 1 ? [...x.cultivos] : [];
  };
  if (isNew && f.finca) { const c = f.cultivos; ponFinca(f.finca); if (c.length) f.cultivos = c; }
  const calcular = () => { for (const l of f.prods) if (!l.manual) { const n = cantidadDe(f.caldo, l.dv, l.du); l.cant = isFinite(n) ? fmtIn(n, 4) : ''; } };
  /* Stock disponible para una línea: lo que hay más lo que ya descuenta este mismo tratamiento. */
  const disponible = (l) => {
    const x = computeStock().get(l.pid); if (!x) return 0;
    let own = 0; for (const m of movsPropios.values()) if (m.producto === l.pid) own += m.cantidad;
    return round(x.q + own, 4);
  };

  const body = openSheet(orig ? 'Tratamiento' : receta ? 'Confirmar tratamiento' : sueltas ? 'Completar tratamiento' : 'Nuevo tratamiento', '<div id="trf"></div>');
  const box = $('#trf', body);
  const opcProd = (l) => {
    const m = computeStock();
    const cats = ['Fitosanitarios', 'Herbicidas', 'Bioestimulantes', 'Fertilizantes'];
    return `<option value="">Elige el producto…</option><option value="__sin" ${l.elegido && !l.pid ? 'selected' : ''}>No está en mi stock (no descontar)</option>` + cats.map((c) => { const xs = [...m.values()].filter((x) => x.p.categoria === c).sort((a, b) => a.p.nombre.localeCompare(b.p.nombre, 'es')); return xs.length ? `<optgroup label="${c}">${xs.map((x) => `<option value="${esc(x.p.id)}" ${l.pid === x.p.id ? 'selected' : ''}>${esc(x.p.nombre)} · ${x.q > EPS ? qty(x.q) : 'sin stock'}</option>`).join('')}</optgroup>` : ''; }).join('');
  };
  const infoLinea = (l) => {
    const n = parseNum(l.cant), ha = parseNum(f.ha);
    const partes = [];
    if (isFinite(n) && isFinite(ha) && ha > 0) partes.push(`${qty(n / ha)} ${l.ud}/ha`);
    if (l.pid && !soloReg()) { const d = disponible(l); partes.push(isFinite(n) && n > d + EPS ? `<span class="neg">solo hay ${qty(d)} en stock</span>` : `stock ${qty(d)}${isFinite(n) ? ' → ' + qty(d - n) : ''}`); }
    return partes.join(' · ');
  };
  const soloReg = () => !!(fincaTrat(f.finca) || {}).soloReg;
  const lineaHTML = (l, i) => {
    const deReceta = !!l.nombre && !l.libre;
    return `<div class="lin" data-l="${l.k}">
      <div class="lin-cab"><b>${l.nombre ? esc(l.nombre) : 'Producto ' + (i + 1)}</b>${l.dv ? `<span>${esc(l.dv)} ${esc(l.du)}/1000 L</span>` : ''}<button type="button" class="lin-x" data-quitar="${l.k}" aria-label="Quitar producto">✕</button></div>
      <label class="fld"><span>${deReceta ? 'En mi stock es' : 'Producto'}</span><select data-c="pid">${opcProd(l)}</select></label>
      ${l.elegido && !l.pid && !deReceta ? `<label class="fld"><span>Nombre comercial</span><input type="text" data-c="nombre" value="${esc(l.nombre)}" autocomplete="off"></label>` : ''}
      <div class="grid2">
        <label class="fld"><span>Cantidad total</span><input type="text" inputmode="decimal" data-c="cant" value="${esc(l.cant)}" placeholder="0"></label>
        <div class="fld"><span>Unidad</span><div class="chips">${['L', 'kg'].map((u) => `<button type="button" class="chip" data-u="${u}" aria-pressed="${l.ud === u}">${u}</button>`).join('')}</div></div>
      </div>
      <p class="hint" data-info>${infoLinea(l)}</p>
      ${!l.pid && l.elegido ? `<div class="chips wrap" style="margin-bottom:12px"><button type="button" class="chip" data-nofito aria-pressed="${!!l.nofito}">No es fitosanitario (pH, foliar, mojante…)</button></div>` : ''}
      ${lineaFito(l) ? `<div class="grid2"><label class="fld"><span>Nº de registro</span><input type="text" data-c="reg" value="${esc(l.reg)}" placeholder="El de la etiqueta" autocomplete="off"></label><label class="fld"><span>Materia activa</span><input type="text" data-c="ma" value="${esc(l.ma)}" placeholder="Opcional" autocomplete="off"></label></div>${l.reg && !l.libre && (prodReceta(rec, l.nombre) || {}).reg === l.reg ? '<p class="hint">Es el nº de la receta de Asesor: comprueba que coincide con tu envase.</p>' : ''}` : ''}
      ${lineaFito(l) && plagas(f).length > 1 ? `<label class="fld"><span>Contra qué va</span><select data-c="prob"><option value="">Todas (${plagas(f).length})</option>${plagas(f).map((y) => `<option value="${esc(plagaTxt(y))}" ${l.prob === plagaTxt(y) ? 'selected' : ''}>${esc(y.e ? y.e.corto : y.txt)}</option>`).join('')}</select></label>` : ''}
    </div>`;
  };
  /* Buscadores de nombre oficial: b.c (cultivo) y b.p (plaga o hierba) guardan lo que se está escribiendo */
  const bus = { c: '', p: '', masC: false };
  const hierba = () => f.tipo === 'Herbicida';
  const quien = (e) => [e.latin && e.latin !== e.corto ? e.latin : '', e.eppo ? 'EPPO ' + e.eppo : 'sin código EPPO', e.clase].filter(Boolean).join(' · ');
  const tuyas = () => {
    const m = new Map(), ya = plagas(f).map((x) => x.e);
    for (const t of state.trats) if ((t.tipo === 'Herbicida') === hierba()) for (const x of plagas(t)) if (x.e && !ya.includes(x.e)) m.set(x.e, (m.get(x.e) || 0) + (NOM.mismo('cultivo', cultTxt(t), cultTxt(f)) ? 5 : 1));
    return [...new Set([...[...m].sort((a, b) => b[1] - a[1]).map(([e]) => e), ...NOM.habituales(hierba() ? 'hierba' : 'plaga')])].filter((e) => !ya.includes(e)).slice(0, 6);
  };
  const resultados = (k) => {
    const tp = k === 'c' ? 'cultivo' : 'plaga', q = bus[k].trim();
    if (MX.norm(q).length < 2) return k === 'c' || plagas(f).length ? '' : `<div class="chips wrap">${tuyas().map((e) => `<button type="button" class="chip" data-nom="p|${esc(e.cod)}">${esc(e.corto)}</button>`).join('')}</div>`;
    let xs = NOM.buscar(tp, q, { cultivo: cultTxt(f), hierba: k === 'c' ? null : hierba() });
    if (!xs.length && k === 'p') xs = NOM.buscar(tp, q, { cultivo: cultTxt(f) });
    return `${xs.map((e) => `<button type="button" class="nom-r" data-nom="${k}|${esc(e.cod)}"><b>${esc(e.corto)}</b><span>${esc(quien(e))}</span></button>`).join('') || `<p class="hint">Nada en la lista oficial con «${esc(q)}». Prueba con otra palabra, el nombre científico o el código EPPO.</p>`}${k === 'p' ? `<button type="button" class="nom-o" data-otros>No está en la lista: poner «Otros: ${esc(q)}»</button>` : ''}`;
  };
  const buscador = (k, ph) => `<input type="search" data-bus="${k}" value="${esc(bus[k])}" placeholder="${ph}" aria-label="${ph}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search"><div class="nom-l" data-res="${k}" aria-live="polite">${resultados(k)}</div>`;
  const lista = (k) => [...new Set(state.trats.map((t) => t[k]).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'es'));

  const draw = () => {
    const x = fichaFinca(f.finca);
    // Los de la ficha de la finca y los elegidos; «Pomelo» y «Toronja, pomelo» son el mismo
    const cultivos = [...f.cultivos, ...((x && x.cultivos) || []).filter((c) => !f.cultivos.some((y) => NOM.mismo('cultivo', c, y)))];
    const raros = f.cultivos.filter((c) => NOM.dudas('cultivo', c).length), ps = plagas(f);
    const hechas = receta ? hechosDe(receta.id) : [];
    const ultCaldo = f.finca ? state.trats.filter((t) => t.finca === f.finca && t.tipo === f.tipo && t.caldo > 0 && t.id !== f.id).sort((a, b) => b.ts - a.ts)[0] : null;
    const r0 = orig && orig.receta ? as.recetas.find((r) => r.id === orig.receta) : receta;
    box.innerHTML = `
      ${receta ? `<div class="notice"><b>${esc(receta.problema || 'Prescripción')} · ${esc(receta.cultivo)}</b><p class="small">Receta del ${fmtDate(receta.fecha)}${receta.finNom ? ` · ${esc(receta.finNom)}` : ''}.${receta.cond ? ' ' + esc(receta.cond) : ''}${receta.obs ? ' ' + esc(receta.obs) : ''}</p>${hechas.length ? `<p class="small">Ya confirmado en: ${hechas.map((t) => `${esc(nomFincaTrat(t))} (${fmtDate(t.fecha)})`).join(', ')}</p>` : ''}</div>` : ''}
      ${sueltas ? '<div class="notice"><b>Estos productos ya se descontaron en Actividad</b><p class="small">Completa los datos: no se vuelven a descontar.</p></div>' : ''}
      ${orig && faltaEn(orig).length ? `<div class="notice"><b>Falta: ${esc(faltaEn(orig).join(', '))}</b><p class="small">Para tenerlo registrado, ${plazoTxt(orig)}.</p></div>` : ''}
      <div class="grid2">
        <label class="fld"><span>Fecha en que se hizo</span><input id="rFe" type="date" max="${todayISO()}" value="${esc(f.fecha)}"></label>
        <label class="fld"><span>Campaña</span><input id="rCa" type="text" inputmode="numeric" maxlength="4" value="${esc(f.campana)}"></label>
      </div>
      <div class="fld"><span>Tipo</span><div class="chips" id="rTi">${TRAT_TIPOS.map((t) => `<button type="button" class="chip" data-v="${t}" aria-pressed="${f.tipo === t}">${t}</button>`).join('')}</div></div>
      <div class="fld"><span>Finca</span><div class="grid2" id="rFi">${fincasTrat().filter((fi) => fi.activa || fi.code === f.finca).map((fi) => `<button type="button" class="opt" data-v="${esc(fi.code)}" aria-pressed="${f.finca === fi.code}">${fi.soloReg ? '' : `<b>${esc(fi.code)}</b>`}${esc(fi.name)}</button>`).join('')}</div></div>
      ${soloReg() ? '<p class="hint">Esta finca no se lleva en Gestión fincas: se guarda el tratamiento, sin descontar stock ni contar como gasto.</p>' : ''}
      <div class="fld"><span>Cultivo (puedes marcar varios)</span><div class="chips wrap" id="rCu">${cultivos.map((c) => `<button type="button" class="chip" data-v="${esc(c)}" aria-pressed="${f.cultivos.includes(c)}">${esc(NOM.corto('cultivo', c))}</button>`).join('')}<button type="button" class="chip" data-otro>+ Otro</button></div>
        ${raros.length ? `<p class="hint warn">«${esc(raros[0])}» no está en la lista oficial: busca el suyo.</p>` : f.cultivos.length ? `<p class="hint">EPPO ${esc(NOM.eppos('cultivo', cultTxt(f)) || 'sin código')}</p>` : ''}
        ${bus.masC || raros.length || !cultivos.length ? buscador('c', 'Buscar cultivo') : ''}</div>
      <div class="grid2">
        <label class="fld"><span>Superficie tratada (ha)</span><input id="rHa" type="text" inputmode="decimal" value="${esc(f.ha)}" placeholder="0"></label>
        <label class="fld"><span>Caldo total (L)</span><input id="rCd" type="text" inputmode="decimal" value="${esc(f.caldo)}" placeholder="${f.prods.some((l) => l.dv) ? 'Calcula las cantidades' : 'Opcional'}"></label>
      </div>
      <p class="hint" id="rCh">${caldoTxt()}</p>
      ${ultCaldo && !f.caldo ? `<div class="chips" style="margin:-4px 0 12px"><button type="button" class="chip" id="rUl">Última vez aquí: ${qty(ultCaldo.caldo)} L</button></div>` : ''}
      <div class="fld" id="rPr"><span>${hierba() ? 'Hierba' : 'Plaga o enfermedad'}</span>${ps.map((y, i) => `<div class="nom-i${y.e || y.otros ? '' : ' mal'}"><div><b>${esc(y.e ? y.e.corto : y.txt)}</b><span>${esc(y.e ? quien(y.e) : y.otros ? 'Fuera de la lista oficial' : 'No está en la lista oficial: busca la suya')}</span></div><button type="button" data-fuera="${i}" aria-label="Quitar ${esc(y.e ? y.e.corto : y.txt)}">✕</button></div>`).join('')}${buscador('p', ps.length ? (hierba() ? 'Añadir otra hierba' : 'Añadir otra plaga') : hierba() ? 'Buscar hierba' : 'Buscar plaga o enfermedad')}</div>
      <h3>Productos</h3>
      ${f.prods.map(lineaHTML).join('')}
      <div class="actions" style="margin-bottom:16px"><button type="button" class="btn" id="rMas">+ Añadir producto</button></div>
      <div class="grid2">
        <label class="fld"><span>Equipo</span><input id="rEq" type="text" value="${esc(f.equipo)}" list="rEqL" placeholder="Atomizador, mochila…" autocomplete="off"></label>
        <label class="fld"><span>Aplicador</span><input id="rAp" type="text" value="${esc(f.aplicador)}" list="rApL" autocomplete="off"></label>
      </div>
      <datalist id="rEqL">${lista('equipo').map((d) => `<option value="${esc(d)}">`).join('')}</datalist><datalist id="rApL">${lista('aplicador').map((d) => `<option value="${esc(d)}">`).join('')}</datalist>
      <div class="grid2">
        <label class="fld"><span>Plazo de seguridad (días)</span><input id="rPl" type="text" value="${esc(f.plazo)}" placeholder="Días o NP" autocomplete="off"></label>
        <label class="fld"><span>Justificación</span><select id="rJu"><option value="">Sin poner</option>${[...new Set([...JUSTIF, ...(f.justif ? [f.justif] : [])])].map((j) => `<option ${f.justif === j ? 'selected' : ''}>${esc(j)}</option>`).join('')}</select></label>
      </div>
      <div class="fld"><span>Eficacia (obligatoria; se te pedirá a los ${EFICACIA_DIAS} días)</span><div class="chips" id="rEf">${EFICACIAS.map((e) => `<button type="button" class="chip" data-v="${e}" aria-pressed="${f.eficacia === e}">${e}</button>`).join('')}</div></div>
      <div class="grid2">
        <label class="fld"><span>Hora de inicio</span><input id="rHo" type="time" value="${esc(f.hora || '')}"></label>
        <label class="fld"><span>Estado BBCH</span><select id="rBb"><option value="">Sin poner</option>${[...BBCH.map(([n, d]) => [String(n), `${n} · ${d}`]), ...(f.bbch && !BBCH.some(([n]) => String(n) === String(f.bbch)) ? [[f.bbch, f.bbch]] : [])].map(([v, d]) => `<option value="${esc(v)}" ${String(f.bbch || '') === v ? 'selected' : ''}>${esc(d)}</option>`).join('')}</select></label>
      </div>
      <label class="fld"><span>Observaciones</span><textarea id="rOb" rows="2" placeholder="Opcional">${esc(f.obs)}</textarea></label>
      ${receta ? `<div class="fld"><span>¿Queda otra finca u otro día por hacer con esta receta?</span><div class="chips" id="rQu"><button type="button" class="chip" data-v="1" aria-pressed="${quedaFinca}">Sí, déjala pendiente</button><button type="button" class="chip" data-v="0" aria-pressed="${!quedaFinca}">No, ciérrala</button></div></div>` : ''}
      <div class="actions"><button class="btn primary" id="rOk">${orig ? 'Guardar' : sueltas ? 'Guardar tratamiento' : receta ? 'Confirmar tratamiento' : 'Guardar tratamiento'}</button></div>
      ${receta ? `<div class="actions"><button class="btn" id="rNo">${hechas.length ? 'No quedan más fincas: cerrar la receta' : 'Descartar: no se hizo o ya está anotado'}</button></div>` : ''}
      ${orig ? '<div class="actions two"><button class="btn danger" id="rDel">Borrar</button><button class="btn" id="rCo">Repetir en otra finca</button></div>' : ''}
      ${orig && r0 ? `<p class="hint" style="margin-top:12px">Viene de la receta de Asesor del ${fmtDate(r0.fecha)}.</p>` : ''}`;
    enlazar();
  };
  const caldoTxt = () => {
    const c = parseNum(f.caldo), h = parseNum(f.ha);
    if (isFinite(c) && isFinite(h) && h > 0) return `${qty(round(c / h, 0))} L/ha de caldo.`;
    return f.prods.some((l) => l.dv && !l.manual) ? 'Al poner el caldo se calcula la cantidad de cada producto.' : '';
  };
  const pintarInfo = () => {
    $('#rCh', box).innerHTML = caldoTxt();
    for (const l of f.prods) { const d = box.querySelector(`[data-l="${l.k}"]`); if (!d) continue; d.querySelector('[data-info]').innerHTML = infoLinea(l); const c = d.querySelector('[data-c="cant"]'); if (c !== document.activeElement) c.value = l.cant; }
  };
  const ponPlagas = (xs) => { f.problema = [...new Set(xs)].join('; '); bus.p = ''; const ps = plagas(f).map(plagaTxt); for (const l of f.prods) if (l.prob && (ps.length < 2 || !ps.includes(l.prob))) l.prob = ''; };
  const elegir = (k, cod) => {
    const e = NOM.lista(k === 'c' ? 'cultivo' : 'plaga').find((x) => x.cod === cod); if (!e) return;
    if (k === 'c') { // sustituye al primero que no se reconocía
      const i = f.cultivos.findIndex((c) => NOM.dudas('cultivo', c).length); if (i >= 0) f.cultivos.splice(i, 1);
      const x = fichaFinca(f.finca), suyo = ((x && x.cultivos) || []).find((c) => NOM.mismo('cultivo', c, e.nombre)) || e.nombre;
      if (!f.cultivos.some((c) => NOM.mismo('cultivo', c, suyo))) f.cultivos.push(suyo); bus.c = ''; bus.masC = false;
    } else { const xs = plagas(f), i = xs.findIndex((y) => !y.e && !y.otros), n = xs.map(plagaTxt); if (i >= 0) n.splice(i, 1, e.nombre); else n.push(e.nombre); ponPlagas(n); }
    draw();
  };
  const enlazar = () => {
    box.querySelectorAll('[data-bus]').forEach((n) => {
      const k = n.dataset.bus, r = box.querySelector(`[data-res="${k}"]`);
      n.oninput = () => { bus[k] = n.value; r.innerHTML = resultados(k); };
      n.onkeydown = (e) => { if (e.key !== 'Enter') return; e.preventDefault(); const b = MX.norm(bus[k]).length > 1 && r.querySelector('[data-nom]'); if (b) b.click(); };
      r.onclick = (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.nom) elegir(...b.dataset.nom.split('|')); else { ponPlagas([...plagas(f).filter((y) => y.e || y.otros).map(plagaTxt), 'Otros: ' + bus.p.replace(/;/g, ',').trim()]); draw(); } };
    });
    $('#rPr', box).onclick = (e) => { const b = e.target.closest('[data-fuera]'); if (b) { ponPlagas(plagas(f).filter((_, i) => i !== Number(b.dataset.fuera)).map(plagaTxt)); draw(); } };
    const txt = (id, k, fn) => { $(id, box).oninput = (e) => { f[k] = e.target.value; if (fn) fn(); }; };
    $('#rFe', box).onchange = (e) => { f.fecha = e.target.value; };
    txt('#rCa', 'campana'); txt('#rEq', 'equipo'); txt('#rAp', 'aplicador'); txt('#rPl', 'plazo'); txt('#rOb', 'obs'); txt('#rHo', 'hora'); txt('#rBb', 'bbch');
    txt('#rHa', 'ha', pintarInfo); txt('#rCd', 'caldo', () => { calcular(); pintarInfo(); });
    $('#rJu', box).onchange = (e) => { f.justif = e.target.value; };
    const ul = $('#rUl', box); if (ul) ul.onclick = () => { f.caldo = ul.textContent.replace(/^.*: /, '').replace(/ L$/, '').replace(/\./g, ''); calcular(); draw(); };
    $('#rTi', box).onclick = (e) => { const b = e.target.closest('[data-v]'); if (b) { f.tipo = b.dataset.v; draw(); } };
    $('#rFi', box).onclick = (e) => { const b = e.target.closest('[data-v]'); if (b) { ponFinca(b.dataset.v); draw(); } };
    $('#rCu', box).onclick = (e) => {
      const b = e.target.closest('.chip'); if (!b) return;
      if (b.hasAttribute('data-otro')) { bus.masC = !bus.masC; bus.c = ''; draw(); if (bus.masC) $('[data-bus="c"]', box).focus(); return; }
      else f.cultivos = f.cultivos.includes(b.dataset.v) ? f.cultivos.filter((c) => c !== b.dataset.v) : [...f.cultivos, b.dataset.v];
      draw();
    };
    $('#rEf', box).onclick = (e) => { const b = e.target.closest('[data-v]'); if (b) { f.eficacia = f.eficacia === b.dataset.v ? '' : b.dataset.v; draw(); } };
    const qu = $('#rQu', box); if (qu) qu.onclick = (e) => { const b = e.target.closest('[data-v]'); if (b) { quedaFinca = b.dataset.v === '1'; draw(); } };
    $('#rMas', box).onclick = () => { f.prods.push(nueva()); draw(); };
    box.querySelectorAll('.lin').forEach((d) => {
      const l = f.prods.find((y) => y.k === Number(d.dataset.l));
      d.oninput = (e) => { const c = e.target.dataset.c; if (!c || c === 'pid') return; l[c] = e.target.value; if (c === 'nombre') l.libre = true; if (c === 'cant') { l.manual = e.target.value.trim() !== ''; pintarInfo(); } };
      d.onchange = (e) => {
        if (e.target.dataset.c !== 'pid') return;
        const v = e.target.value; l.elegido = !!v; l.pid = v === '__sin' ? '' : v;
        if (v === '__sin' && !l.nombre) l.libre = true;
        if (l.pid) { if (l.libre) { l.nombre = ''; l.libre = false; } l.nofito = false; }
        const u = fichaLinea(l.pid, l.nombre, l.libre ? null : prodReceta(rec, l.nombre)); l.reg = u.reg; l.ma = u.ma; draw();
      };
      d.onclick = (e) => {
        const u = e.target.closest('[data-u]'), q = e.target.closest('[data-quitar]'), n = e.target.closest('[data-nofito]');
        if (u) { l.ud = u.dataset.u; draw(); }
        else if (q) { f.prods = f.prods.filter((y) => y !== l); draw(); }
        else if (n) { l.nofito = !l.nofito; draw(); }
      };
    });
    $('#rOk', box).onclick = guardar;
    const no = $('#rNo', box); if (no) no.onclick = () => { const h = hechosDe(receta.id).length; if (commit((c) => { c.recetas[receta.id] = h ? 'ok' : 'no'; })) { closeSheet(); toast(h ? 'Receta cerrada' : 'Descartada: la tienes al final de la lista'); } };
    const co = $('#rCo', box); if (co) co.onclick = () => reopenSheet(() => openTratForm({ copia: orig }));
    const del = $('#rDel', box); if (del) armDelete(del, () => {
      if (commit((c) => { c.trats = c.trats.filter((t) => t.id !== orig.id); c.movs = c.movs.filter((m) => m.trat !== orig.id); if (orig.receta) delete c.recetas[orig.receta]; })) { closeSheet(); toast('Borrado: los productos vuelven al stock'); }
    });
  };

  const guardar = () => {
    if (!f.fecha) return toast('Pon la fecha en que se hizo', true);
    if (f.fecha > todayISO()) return toast('La fecha no puede ser posterior a hoy', true);
    const camp = parseInt(f.campana, 10);
    if (!(String(camp) === String(f.campana).trim() && camp >= 2000 && camp <= 2100)) return toast('Campaña no válida: escribe un año, por ejemplo 2027', true);
    if (!f.finca) return toast('Elige la finca', true);
    const rc = f.cultivos.find((c) => NOM.dudas('cultivo', c).length); if (rc) return toast(`«${rc}» no está en la lista oficial: busca el cultivo y elige el suyo`, true);
    if (bus.p.trim() && !f.problema) return toast(`Has escrito «${bus.p.trim()}» sin elegirlo: pulsa el suyo en la lista`, true);
    const rp = NOM.dudas('plaga', f.problema, cultTxt(f))[0]; if (rp) return toast(`«${rp}» no está en la lista oficial: busca ${hierba() ? 'la hierba' : 'la plaga'} y elige la suya`, true);
    const ha = parseNum(f.ha); if (!(ha > 0)) return toast('Pon la superficie tratada (ha)', true);
    let caldo = 0; if (String(f.caldo).trim()) { caldo = parseNum(f.caldo); if (!(caldo > 0)) return toast('El caldo no es un número válido', true); }
    const prods = f.prods.filter((l) => l.nombre || l.elegido);
    if (!prods.length) return toast('Añade al menos un producto', true);
    for (const l of prods) {
      const n = nomLinea(l) || 'el producto';
      if (!l.elegido) return toast(`Elige qué producto de tu stock es «${n}», o «No está en mi stock»`, true);
      if (!l.pid && !l.nombre.trim()) return toast('Escribe el nombre comercial del producto', true);
      if (!(parseNum(l.cant) > 0)) return toast(`Pon la cantidad de «${n}»`, true);
    }
    const deFito = prods.filter(lineaFito), nps = plagas(f).map(plagaTxt);
    if (nps.length > 1 && deFito.length && deFito.every((l) => l.prob)) { const s = nps.find((y) => !deFito.some((l) => l.prob === y)); if (s) return toast(`Ningún producto va contra «${NOM.corto('plaga', s)}»: quítala o cámbialo en «Contra qué va»`, true); }
    const id = orig ? orig.id : nuevoId('tr');
    const sinStock = soloReg();
    const ok = commit((c) => {
      const antes = new Map(c.movs.filter((m) => movsPropios.has(m.id)).map((m) => [m.id, m]));
      c.movs = c.movs.filter((m) => !antes.has(m.id));
      // Precio medio como si este tratamiento aún no hubiera salido, para lo que sale por primera vez
      const stock = computeStock(c);
      const lineas = prods.map((l) => {
        const cant = round(parseNum(l.cant), 4);
        const out = { nombre: l.nombre.trim() || prodNombre(l.pid), pid: l.pid || '', dv: l.dv || '', du: l.du, ud: l.ud, cant, reg: lineaFito(l) ? l.reg.trim() : '', ma: lineaFito(l) ? l.ma.trim() : '', nofito: !!l.nofito, mov: null, ...(lineaFito(l) && l.prob ? { prob: l.prob } : {}) };
        if (l.nombre && !l.libre) c.prodRec[MX.norm(l.nombre)] = { pid: l.pid || '', nofito: !!l.nofito };
        if (!l.pid || sinStock) return out;
        const p = c.productos.find((y) => y.id === l.pid); if (!p) throw new Error(`«${out.nombre}» ya no está en tus productos`);
        const m0 = l.mov ? antes.get(l.mov) : null;
        const x = stock.get(p.id);
        const precio = m0 && m0.producto === p.id ? m0.precio : (x && x.avg != null ? x.avg : 0); // el precio congelado no cambia al corregir
        const importe = m0 && m0.producto === p.id && Math.abs(m0.cantidad - cant) < 1e-9 ? m0.importe : round(cant * precio, 4);
        const m = { id: m0 ? m0.id : uid(), ts: m0 ? m0.ts : Date.now(), fecha: f.fecha, campana: camp, categoria: 'Gasto', tipo: p.categoria, tipo2: '', finca: f.finca, desc: p.nombre, producto: p.id, cantidad: cant, precio, importe, trat: id };
        c.movs.push(m); out.mov = m.id;
        return out;
      });
      const t = { id, ts: orig ? orig.ts : Date.now(), receta: f.receta || null, fecha: f.fecha, campana: camp, finca: f.finca, fincaNom: fincaTrat(f.finca)?.name || '', cultivos: f.cultivos, ha: round(ha, 4), tipo: f.tipo, problema: f.problema.trim(), caldo, equipo: f.equipo.trim(), aplicador: f.aplicador.trim(), justif: f.justif, plazo: String(f.plazo).trim(), eficacia: f.eficacia, hora: f.hora || '', bbch: String(f.bbch || '').trim(), obs: f.obs.trim(), prods: lineas };
      if (orig) c.trats = c.trats.map((y) => (y.id === id ? t : y)); else c.trats.push(t);
      if (receta && !quedaFinca) c.recetas[receta.id] = 'ok';
    });
    if (!ok) return;
    ui.tratTipo = f.tipo; ui.tratMes = monthOf(f.fecha);
    closeSheet(); renderAll();
    const t = state.trats.find((y) => y.id === id), fal = faltaEn(t), n = t.prods.filter((l) => l.mov).length;
    toast((n && !orig && !sueltas ? `Guardado · ${n} ${n === 1 ? 'producto descontado' : 'productos descontados'}` : 'Guardado') + (fal.length ? ` · falta ${fal.join(', ')}` : ''));
  };
  if (receta || copia) calcular();
  draw();
}

/* ---------- Copia a la hoja (pestaña «Tratamientos»): una fila por producto ---------- */
// La hora y el BBCH van delante de las observaciones: así llegan al cuaderno sin cambiar el script de la hoja
const obsHoja = (t) => [t.hora && 'Hora ' + t.hora, t.bbch && 'BBCH ' + t.bbch, t.obs].filter(Boolean).join(' · ');
function tratTabla() {
  const out = [];
  for (const t of [...state.trats].sort((a, b) => b.fecha.localeCompare(a.fecha) || b.ts - a.ts)) {
    const f = faltaEn(t), fi = fincaTrat(t.finca), est = f.length ? 'Falta: ' + f.join(', ') : 'Completo';
    for (const l of t.prods) out.push([t.fecha, nomFincaTrat(t), (fi && fi.mid) || '', NOM.oficial('cultivo', cultTxt(t)), t.ha, t.tipo, l.prob || t.problema, nomLinea(l), l.reg || '', l.ma || '', lineaFito(l) ? 'Sí' : 'No',
      l.cant, l.ud, round(l.cant / t.ha, 4), t.caldo || '', t.caldo ? round(t.caldo / t.ha, 0) : '', t.plazo, t.justif, t.eficacia, t.equipo, t.aplicador, obsHoja(t), l.mov ? 'Sí' : 'No', t.receta ? 'Asesor' : 'A mano', est,
      new Date(t.ts - new Date(t.ts).getTimezoneOffset() * 60000).toISOString().slice(0, 10), t.id]);
  }
  return out;
}

/* ---------- Ajustes: conectar con Asesor ---------- */
function asText() {
  if (!asOn()) return '';
  if (asRunning) return 'Comprobando Asesor…';
  if (as.lastError) return 'Asesor: ' + as.lastError;
  return `Prescripciones desde el ${fmtDate(state.settings.tratDesde)} · ${porConfirmar().length} por confirmar · comprobado ${ago(as.lastFetch)}`;
}
function renderAsLine() { const l = $('#asLine'); if (l) l.textContent = asText(); }
function drawAs(box) {
  if (asOn()) {
    box.innerHTML = `
      <p class="small" id="asLine">${esc(asText())}</p>
      <p class="small">Tus prescripciones de Asesor salen en la pestaña Tratamientos para confirmarlas. Se comprueba al abrir la app. En este móvil no se guarda nada de tus clientes.</p>
      <div class="actions"><button class="btn primary" id="asNow">Comprobar ahora</button><button class="btn danger" id="asOff">Desconectar</button></div>`;
    $('#asNow', box).onclick = () => refreshAsesor({ manual: true });
    $('#asOff', box).onclick = () => { as = { url: '', clave: '', recetas: [], lastFetch: null, lastError: '' }; saveAs(); drawAs(box); renderAll(); toast('Asesor desconectado (lo ya confirmado se queda)'); };
    return;
  }
  box.innerHTML = `
    <p class="small">Para confirmar aquí las prescripciones que te haces en Asesor. Usa la dirección y la clave que tienes en Asesor → ⚙ Ajustes → copia a la hoja «Asesor».</p>
    ${mxOn() && IX ? '' : '<p class="hint warn">Conecta antes los maestros (arriba en esta pantalla).</p>'}
    <label class="fld"><span>Dirección del script de Asesor (termina en /exec)</span><input id="asU" type="url" value="${esc(as.url)}" placeholder="https://script.google.com/macros/s/…/exec" autocomplete="off"></label>
    <label class="fld"><span>Clave</span><input id="asK" type="password" value="${esc(as.clave)}" autocomplete="off"></label>
    <label class="fld"><span>Traer las recetas desde</span><input id="asD" type="date" value="${esc(state.settings.tratDesde || '2027-01-01')}"></label>
    <p class="hint">Pon la fecha desde la que quieres llevar aquí los tratamientos. Lo anterior ya lo tienes en Actividad.</p>
    <div class="actions"><button class="btn primary" id="asOnB">Probar y conectar</button></div>`;
  $('#asOnB', box).onclick = async () => {
    const url = $('#asU', box).value.trim(), clave = $('#asK', box).value.trim(), desde = $('#asD', box).value;
    if (!URL_SCRIPT.test(url)) return toast('La dirección debe ser la del script de Asesor y terminar en /exec', true);
    if (!clave) return toast('Escribe la clave', true);
    if (!desde) return toast('Elige la fecha', true);
    if (url === mx.url || url === vt.url || url === sync.url) return toast('Esa dirección es la de otra hoja: aquí va la del script de Asesor', true);
    try {
      const rs = await leerAsesor(url, clave);
      as = { url, clave, recetas: rs, lastFetch: new Date().toISOString(), lastError: '' }; saveAs();
      commit((c) => { c.settings.tratDesde = desde; });
      drawAs(box); toast(`Conectado con Asesor · ${porConfirmar().length} por confirmar`);
    } catch (e) { toast(e.message || 'No se pudo conectar', true); }
  };
}
