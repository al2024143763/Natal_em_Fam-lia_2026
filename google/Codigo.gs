/*
 * Natal em Família 2026: guarda os dados do site nesta folha do Google.
 *
 * Como instalar: ver INSTALAR.md no repositório.
 * 1. Muda a palavra-passe da Gestão na linha abaixo.
 * 2. Corre a função "preparar" uma vez (cria os separadores e as 4 famílias).
 * 3. Implementar > Nova implementação > Aplicação Web, executar como "Eu", acesso "Qualquer pessoa".
 */
const SENHA_GESTAO = 'muda-esta-palavra';

const MAX_LINHAS = 400;
const TABS = {
  evento:   ['titulo', 'data', 'hora', 'morada', 'notas'],
  familias: ['id', 'nome', 'c'],
  itens:    ['id', 'cat', 'txt', 'fam', 'qtd', 'nota', 'quem', 'por', 'ok', 't'],
  pessoas:  ['id', 'nome', 'fam', 'tam', 'por', 't'],
  despesas: ['id', 'desc', 'valor', 'fam', 'por', 't']
};
const LIM = { titulo: 60, data: 10, hora: 5, morada: 120, notas: 600, nome: 40, cat: 20, txt: 80, fam: 30,
  qtd: 30, nota: 200, quem: 40, tam: 10, desc: 60 };
const NUM = { c: 1, t: 1, valor: 1 };
const BOOL = { ok: 1 };
const CATS = ['ementa', 'sobremesas', 'bebidas', 'pijamas', 'presentes', 'jogos', 'filmes', 'casa', 'extras'];
const SIZES = ['2 anos', '4 anos', '6 anos', '8 anos', '10 anos', '12 anos', '14 anos', 'XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'];
const PUBLICAS = ['itens', 'pessoas', 'despesas'];

/* ---------- correr uma vez ---------- */
function preparar() {
  const ss = SpreadsheetApp.getActive();
  Object.keys(TABS).forEach(function (n) {
    const sh = ss.getSheetByName(n) || ss.insertSheet(n);
    sh.getRange('A:Z').setNumberFormat('@');
    sh.getRange(1, 1, 1, TABS[n].length).setValues([TABS[n]]).setFontWeight('bold');
    sh.setFrozenRows(1);
  });
  if (!lerTab('familias').length) {
    for (let i = 0; i < 4; i++) escrever('familias', { id: 'f' + (i + 1), nome: 'Família ' + (i + 1), c: i });
  }
  if (!lerTab('evento').length) {
    escrever('evento', { titulo: 'Natal em família', data: '2026-12-24', hora: '', morada: 'Em casa da Bianca', notas: '' });
  }
}

/* ---------- pedidos do site ---------- */
function doGet() {
  return json(estado());
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    const b = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    agir(b);
    return json({ ok: true, estado: estado() });
  } catch (err) {
    return json({ ok: false, erro: String((err && err.message) || err) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

function agir(b) {
  const admin = typeof b.senha === 'string' && b.senha === SENHA_GESTAO;
  const por = String(b.por || '').slice(0, 40);
  const col = b.col;
  if (b.a === 'senha') {
    if (!admin) throw new Error('Palavra-passe errada');
    return;
  }
  if (b.a === 'evento') {
    if (!admin) throw new Error('Só a Gestão pode mudar os detalhes');
    const d = limpar('evento', b.data || {});
    const sh = tab('evento');
    sh.getRange(2, 1, 1, TABS.evento.length).setValues([TABS.evento.map(function (k) { return celula(d[k]); })]);
    return;
  }
  if (!TABS[col] || col === 'evento') throw new Error('Pedido inválido');
  if (col === 'familias' && !admin) throw new Error('Só a Gestão pode mudar as famílias');
  if (PUBLICAS.indexOf(col) < 0 && col !== 'familias') throw new Error('Pedido inválido');

  if (b.a === 'add') {
    const rows = lerTab(col);
    if (rows.length >= MAX_LINHAS) throw new Error('A lista está cheia: apaga entradas antigas');
    const d = limpar(col, b.data || {});
    if (!admin) delete d.ok;
    d.id = col.charAt(0) + Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36);
    d.por = por;
    d.t = Date.now();
    if (col === 'itens') d.ok = false;
    validar(col, d);
    escrever(col, d);
    return;
  }

  const rows = lerTab(col);
  const idx = rows.findIndex(function (r) { return r.id === String(b.id); });
  if (idx < 0) throw new Error('Já não existe: alguém apagou entretanto');
  const atual = rows[idx];
  if (!admin && !(atual.por && atual.por === por)) throw new Error('Só podes mudar o que tu puseste');

  if (b.a === 'upd') {
    const d = limpar(col, b.data || {});
    if (!admin) delete d.ok;
    const novo = Object.assign({}, atual, d, { id: atual.id, por: atual.por, t: atual.t });
    validar(col, novo);
    tab(col).getRange(atual._r, 1, 1, TABS[col].length).setValues([TABS[col].map(function (k) { return celula(novo[k]); })]);
    return;
  }
  if (b.a === 'del') {
    if (col === 'familias') {
      const usada = ['itens', 'pessoas', 'despesas'].some(function (c) {
        return lerTab(c).some(function (r) { return r.fam === atual.id; });
      });
      if (usada) throw new Error('Esta família ainda tem contributos, pessoas ou despesas');
    }
    tab(col).deleteRow(atual._r);
    return;
  }
  throw new Error('Pedido inválido');
}

function validar(col, d) {
  const fams = lerTab('familias').map(function (f) { return f.id; });
  if (col === 'familias') { if (!d.nome) throw new Error('Falta o nome'); return; }
  if (fams.indexOf(d.fam) < 0) throw new Error('Escolhe a família');
  if (col === 'itens') {
    if (CATS.indexOf(d.cat) < 0) throw new Error('Categoria inválida');
    if (!d.txt) throw new Error('Falta dizer o quê');
  }
  if (col === 'pessoas') {
    if (!d.nome) throw new Error('Falta o nome');
    if (SIZES.indexOf(d.tam) < 0) throw new Error('Tamanho inválido');
  }
  if (col === 'despesas') {
    if (!d.desc) throw new Error('Falta dizer o quê');
    if (!(d.valor > 0) || d.valor > 100000) throw new Error('Escreve um valor válido, ex.: 24,50');
    d.valor = Math.round(d.valor * 100) / 100;
  }
}

/* ---------- folha ---------- */
function tab(n) {
  const sh = SpreadsheetApp.getActive().getSheetByName(n);
  if (!sh) throw new Error('Falta correr "preparar" na folha');
  return sh;
}

function lerTab(n) {
  const v = tab(n).getDataRange().getValues();
  const out = [];
  for (let r = 1; r < v.length; r++) {
    const o = {};
    TABS[n].forEach(function (k, i) {
      let x = v[r][i];
      if (x instanceof Date) x = Utilities.formatDate(x, Session.getScriptTimeZone(), k === 'hora' ? 'HH:mm' : 'yyyy-MM-dd');
      if (NUM[k]) x = Number(x) || 0;
      else if (BOOL[k]) x = x === true || String(x).toLowerCase() === 'true';
      else x = x == null ? '' : String(x);
      o[k] = x;
    });
    Object.defineProperty(o, '_r', { value: r + 1, enumerable: false });
    if (n === 'evento' || o.id) out.push(o);
  }
  return out;
}

function escrever(n, o) {
  tab(n).appendRow(TABS[n].map(function (k) { return celula(o[k]); }));
}

function celula(v) {
  if (v == null) return '';
  const s = String(v);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function limpar(col, d) {
  const out = {};
  TABS[col].forEach(function (k) {
    if (k === 'id' || k === 'por' || k === 't' || !(k in d)) return;
    if (NUM[k]) out[k] = Number(d[k]) || 0;
    else if (BOOL[k]) out[k] = !!d[k];
    else out[k] = String(d[k] == null ? '' : d[k]).trim().slice(0, LIM[k] || 100);
  });
  return out;
}

function estado() {
  return {
    evento: lerTab('evento')[0] || {},
    familias: lerTab('familias'),
    itens: lerTab('itens'),
    pessoas: lerTab('pessoas'),
    despesas: lerTab('despesas')
  };
}

function json(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
