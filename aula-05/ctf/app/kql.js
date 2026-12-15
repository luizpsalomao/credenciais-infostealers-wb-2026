// KQL simplificado para o painel EDR. Cobre o que o exercício usa:
//   Tabela | where ... | project a, b | sort by x [asc|desc] | take N | summarize count() by a, b | distinct a, b
// Operadores: == != =~ contains !contains has startswith endswith in !in > < >= <=, and, or, parênteses,
// isempty(campo) e isnotempty(campo). Como no KQL de verdade, == diferencia maiúsculas e contains não.
(function () {
  function tokens(s) {
    const re = /\s*(?:("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(==|!=|=~|>=|<=|>|<|\(|\)|,)|(!?[A-Za-z_][A-Za-z0-9_]*)|(-?\d+(?:\.\d+)?))/y;
    const out = []; let m; re.lastIndex = 0;
    while (re.lastIndex < s.length) {
      const pos = re.lastIndex;
      m = re.exec(s);
      if (!m) { if (/^\s*$/.test(s.slice(pos))) break; throw new Error("não entendi a partir de: " + s.slice(pos, pos + 25)); }
      if (m[1] !== undefined) out.push({ t: "str", v: m[1].slice(1, -1).replace(/\\(.)/g, "$1") });
      else if (m[2] !== undefined) out.push({ t: "op", v: m[2] });
      else if (m[3] !== undefined) out.push({ t: "id", v: m[3] });
      else if (m[4] !== undefined) out.push({ t: "num", v: Number(m[4]) });
    }
    return out;
  }
  function dividePipes(q) {
    const partes = []; let atual = "", aspas = null;
    for (const c of q) {
      if (aspas) { atual += c; if (c === aspas) aspas = null; continue; }
      if (c === '"' || c === "'") { aspas = c; atual += c; continue; }
      if (c === "|") { partes.push(atual); atual = ""; continue; }
      atual += c;
    }
    partes.push(atual);
    return partes.map(p => p.replace(/\/\/.*$/gm, "").trim()).filter(Boolean);
  }
  const PALAVRAS = ["contains", "!contains", "has", "!has", "startswith", "endswith", "in", "!in", "contains_cs"];
  function parseExpr(tk, campos) {
    let i = 0;
    const olha = () => tk[i], pega = () => tk[i++];
    function valor() {
      const x = pega();
      if (!x) throw new Error("faltou um valor no fim da condição");
      if (x.t === "str" || x.t === "num") return x.v;
      throw new Error("valor inválido: " + x.v + " (use aspas em texto)");
    }
    function campo(nome) {
      const c = campos.find(c => c.toLowerCase() === nome.toLowerCase());
      if (!c) throw new Error("campo inexistente: " + nome + ". Campos: " + campos.join(", "));
      return c;
    }
    function prim() {
      const x = olha();
      if (!x) throw new Error("condição incompleta");
      if (x.t === "op" && x.v === "(") { pega(); const e = ou(); const f = pega(); if (!f || f.v !== ")") throw new Error("faltou fechar parênteses"); return e; }
      if (x.t === "id" && /^(isempty|isnotempty)$/i.test(x.v)) {
        pega(); if (pega()?.v !== "(") throw new Error("use " + x.v + "(Campo)");
        const c = campo(pega().v); if (pega()?.v !== ")") throw new Error("faltou fechar parênteses");
        const vazio = /^isempty$/i.test(x.v);
        return r => ((r[c] ?? "") === "") === vazio;
      }
      if (x.t !== "id") throw new Error("esperava um campo e veio " + x.v);
      const c = campo(pega().v);
      const op = pega();
      if (!op) throw new Error("faltou o operador depois de " + c);
      const o = op.v.toLowerCase();
      if (o === "in" || o === "!in") {
        if (pega()?.v !== "(") throw new Error("use: campo in (\"a\", \"b\")");
        const lista = [];
        while (olha() && olha().v !== ")") { lista.push(String(valor())); if (olha()?.v === ",") pega(); }
        pega();
        return r => lista.includes(String(r[c] ?? "")) === (o === "in");
      }
      if (op.t === "id" && !PALAVRAS.includes(o)) throw new Error("operador desconhecido: " + op.v);
      const v = valor(), vs = String(v).toLowerCase();
      const num = typeof v === "number";
      switch (o) {
        case "==": return r => (num ? Number(r[c]) === v : String(r[c] ?? "") === String(v));
        case "!=": return r => (num ? Number(r[c]) !== v : String(r[c] ?? "") !== String(v));
        case "=~": return r => String(r[c] ?? "").toLowerCase() === vs;
        case "contains": case "has": return r => String(r[c] ?? "").toLowerCase().includes(vs);
        case "contains_cs": return r => String(r[c] ?? "").includes(String(v));
        case "!contains": case "!has": return r => !String(r[c] ?? "").toLowerCase().includes(vs);
        case "startswith": return r => String(r[c] ?? "").toLowerCase().startsWith(vs);
        case "endswith": return r => String(r[c] ?? "").toLowerCase().endsWith(vs);
        case ">": return r => cmp(r[c], v) > 0;
        case "<": return r => cmp(r[c], v) < 0;
        case ">=": return r => cmp(r[c], v) >= 0;
        case "<=": return r => cmp(r[c], v) <= 0;
      }
      throw new Error("operador desconhecido: " + op.v);
    }
    function e() { let a = prim(); while (olha() && olha().t === "id" && olha().v.toLowerCase() === "and") { pega(); const b = prim(), x = a; a = r => x(r) && b(r); } return a; }
    function ou() { let a = e(); while (olha() && olha().t === "id" && olha().v.toLowerCase() === "or") { pega(); const b = e(), x = a; a = r => x(r) || b(r); } return a; }
    const f = ou();
    if (i < tk.length) throw new Error("sobrou algo na condição: " + tk.slice(i).map(t => t.v).join(" "));
    return f;
  }
  function cmp(a, b) {
    if (typeof b === "number") return Number(a) - b;
    return String(a ?? "").localeCompare(String(b));
  }
  function listaCampos(txt, campos) {
    return txt.split(",").map(s => s.trim()).filter(Boolean).map(n => {
      const c = campos.find(c => c.toLowerCase() === n.toLowerCase());
      if (!c) throw new Error("campo inexistente: " + n);
      return c;
    });
  }
  window.KQL = function (consulta, tabelas) {
    const partes = dividePipes(consulta);
    if (!partes.length) throw new Error("escreva uma consulta, começando pelo nome da tabela");
    const nome = Object.keys(tabelas).find(t => t.toLowerCase() === partes[0].toLowerCase());
    if (!nome) throw new Error("tabela inexistente: " + partes[0] + ". Tabelas: " + Object.keys(tabelas).join(", "));
    let linhas = tabelas[nome].slice();
    let campos = linhas.length ? Object.keys(linhas[0]) : [];
    for (const p of partes.slice(1)) {
      const m = p.match(/^(\w+)(?:\s+by)?\s*([\s\S]*)$/i);
      const op = m[1].toLowerCase(), resto = m[2].trim();
      if (op === "where") { const f = parseExpr(tokens(resto), campos); linhas = linhas.filter(f); }
      else if (op === "project") { const cs = listaCampos(resto, campos); linhas = linhas.map(r => Object.fromEntries(cs.map(c => [c, r[c]]))); campos = cs; }
      else if (op === "sort" || op === "order") {
        const mm = resto.match(/^(\w+)(?:\s+(asc|desc))?$/i);
        if (!mm) throw new Error("use: sort by Campo asc  ou  sort by Campo desc");
        const c = listaCampos(mm[1], campos)[0], s = (mm[2] || "desc").toLowerCase() === "asc" ? 1 : -1;
        linhas.sort((a, b) => s * cmp(a[c], typeof b[c] === "number" ? b[c] : String(b[c] ?? "")));
      }
      else if (op === "take" || op === "limit") { const n = parseInt(resto, 10); if (!(n >= 0)) throw new Error("use: take 50"); linhas = linhas.slice(0, n); }
      else if (op === "distinct") { const cs = listaCampos(resto, campos); const vis = new Set(); linhas = linhas.filter(r => { const k = cs.map(c => r[c]).join("\u0001"); if (vis.has(k)) return false; vis.add(k); return true; }).map(r => Object.fromEntries(cs.map(c => [c, r[c]]))); campos = cs; }
      else if (op === "summarize") {
        const mm = resto.match(/^count\(\)\s*by\s+([\s\S]+)$/i);
        if (!mm) throw new Error("use: summarize count() by Campo1, Campo2");
        const cs = listaCampos(mm[1], campos); const g = new Map();
        for (const r of linhas) { const k = cs.map(c => r[c]).join("\u0001"); if (!g.has(k)) g.set(k, Object.assign(Object.fromEntries(cs.map(c => [c, r[c]])), { count_: 0 })); g.get(k).count_++; }
        linhas = [...g.values()].sort((a, b) => b.count_ - a.count_); campos = cs.concat("count_");
      }
      else throw new Error("comando não suportado neste painel: " + m[1] + ". Use where, project, sort by, take, distinct, summarize count() by");
    }
    return { linhas, campos };
  };
})();
