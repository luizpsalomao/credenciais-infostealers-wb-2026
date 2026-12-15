// CTF guiado · Laboratório Vereda (SIMULADO). Uma página só: ?p=central (padrão), portal, busca, edr, firewall, lab.
(function () {
  "use strict";
  const CHAVE = "vereda-ctf-v4";
  const CTFD = "https://ctf.osintecachaca.com.br/stealers/challenges";
  const PENA_DICA = 0.25;
  const PAINEIS = [
    { id: "central", nome: "Central" },
    { id: "forum", nome: "Fórum" },
    { id: "pgp", nome: "PGP" },
    { id: "portal", nome: "Portal · auditoria" },
    { id: "busca", nome: "Busca de logs" },
    { id: "edr", nome: "EDR" },
    { id: "firewall", nome: "Firewall" },
    { id: "lab", nome: "Laboratório" },
  ];
  const $ = (s, el = document) => el.querySelector(s);
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const h = (html) => { const d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstElementChild; };
  const pagina = new URLSearchParams(location.search).get("p") || "central";

  // ------------------------------------------------------------ estado (fica no navegador do aluno)
  function ler() { try { return JSON.parse(localStorage.getItem(CHAVE)) || { q: {}, paineis: {}, lab: {} }; } catch { return { q: {}, paineis: {}, lab: {} }; } }
  let E = ler();
  function salvar() { localStorage.setItem(CHAVE, JSON.stringify(E)); }
  window.addEventListener("storage", ev => { if (ev.key === CHAVE) { E = ler(); desenhaTopo(); if (pagina !== "central") desenhaPainel(); else desenhaCentral(); } });

  async function get(u) { const r = await fetch(u); if (!r.ok && r.status !== 400 && r.status !== 404) throw new Error(r.status); return r.json(); }
  async function post(u, corpo) { const r = await fetch(u, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(corpo) }); return r.json(); }
  function aviso(t) { const a = $("#aviso"); a.textContent = t; a.hidden = false; clearTimeout(aviso.t); aviso.t = setTimeout(() => (a.hidden = true), 2600); }

  // copiar ao clicar em código e comandos
  document.addEventListener("click", ev => {
    const el = ev.target.closest(".cmd pre, code.copia, .copia");
    if (!el) return;
    const txt = el.textContent;
    const ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); } catch { }
    ta.remove();
    navigator.clipboard?.writeText(txt).catch(() => { });
    el.classList.add("copiado"); setTimeout(() => el.classList.remove("copiado"), 900);
    aviso("copiado");
  });

  let PERG = [];
  const total = () => PERG.reduce((s, q) => s + (E.q[q.id]?.ganho || 0), 0);
  const maximo = () => PERG.filter(q => !q.bonus).reduce((s, q) => s + q.pontos, 0);

  function desenhaTopo() {
    const nav = $("#nav"); nav.innerHTML = "";
    for (const p of PAINEIS) {
      const a = document.createElement("a");
      a.href = p.id === "central" ? "./" : "?p=" + p.id;
      a.textContent = p.nome;
      if (p.id !== "central") a.target = "_blank";
      if (p.id === pagina) a.classList.add("ativo");
      if (p.id !== "central" && !E.paineis[p.id]) { a.classList.add("trava"); a.title = "bloqueado · abre com a pergunta que usa este painel"; a.insertAdjacentHTML("beforeend", '<svg class="cad" viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="1.5"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" fill="none"/></svg>'); }
      nav.appendChild(a);
    }
    $("#placar").innerHTML = `Pontos <b>${total()}</b> <span style="color:var(--muted)">de ${maximo()} + bônus</span>`;
    const z = $("#zerar-topo");
    if (z && pagina === "central") { z.hidden = false; z.onclick = () => confirma(z, "Clique de novo para apagar tudo", zerarTudo); }
  }
  // apaga o progresso inteiro deste navegador (os painéis abertos em outras abas recebem o evento storage)
  function zerarTudo() { clearInterval(tique); localStorage.removeItem(CHAVE); E = ler(); sel = "inicio"; desenhaTopo(); desenhaCentral(); window.scrollTo(0, 0); }

  // ------------------------------------------------------------ central
  let sel = null, tique = null;
  function estado(q) { return E.q[q.id]?.estado || "pronta"; }
  function liberada(q) {
    const i = PERG.indexOf(q);
    return i === 0 || ["certa", "revelada", "pulada"].includes(estado(PERG[i - 1]));
  }
  function ativa() { return PERG.find(q => estado(q) === "ativa"); }
  function acabou() { return PERG.every(q => ["certa", "revelada", "pulada"].includes(estado(q))); }

  // Redesenhar a central não pode jogar a página para o topo: segura a altura e devolve a rolagem.
  function desenhaCentral() {
    const raiz = $("#raiz"), y = window.scrollY;
    raiz.style.minHeight = raiz.offsetHeight + "px";
    desenhaCentralJa();
    window.scrollTo(0, y);
    setTimeout(() => { raiz.style.minHeight = ""; }, 400);
  }
  function desenhaCentralJa() {
    const raiz = $("#raiz"), rolagem = $(".lista")?.scrollTop || 0; raiz.innerHTML = "";
    const g = h(`<div class="central"><aside class="lista"><h3>Incidente</h3><div id="item-inc"></div><div id="itens"></div><h3 style="margin-top:22px">Fim</h3><div id="item-fim"></div></aside><section class="palco" id="palco"></section></div>`);
    raiz.appendChild(g);
    if (!sel) sel = (ativa() || PERG.find(q => liberada(q) && !["certa", "revelada", "pulada"].includes(estado(q))) || PERG[0]).id;
    const inc = h(`<div class="item ${sel === "inicio" ? "sel" : ""}"><span class="num">!</span><span class="tit">Abertura do incidente</span><span class="pts"></span></div>`);
    inc.onclick = () => { sel = "inicio"; desenhaCentral(); };
    $("#item-inc").appendChild(inc);
    const itens = $("#itens");
    let topo = null;
    for (const q of PERG) {
      if (q.topico !== topo) { topo = q.topico; itens.appendChild(h(`<h3 style="margin-top:22px">${esc(topo || "Perguntas")}</h3>`)); }
      const st = estado(q), lib = liberada(q);
      const it = h(`<div class="item ${st} ${lib ? "" : "bloq"} ${sel === q.id ? "sel" : ""}"><span class="num">${q.n}</span><span class="tit">${esc(q.titulo)}${q.bonus ? '<span class="bon">bônus</span>' : ""}</span><span class="pts">${st === "certa" ? E.q[q.id].ganho : q.pontos}</span></div>`);
      if (lib) it.onclick = () => { sel = q.id; desenhaCentral(); window.scrollTo(0, 0); };
      itens.appendChild(it);
    }
    const fim = h(`<div class="item ${acabou() ? "" : "bloq"} ${sel === "fim" ? "sel" : ""}"><span class="num">✓</span><span class="tit">Placar e relatório</span><span class="pts"></span></div>`);
    if (acabou()) fim.onclick = () => { sel = "fim"; desenhaCentral(); };
    $("#item-fim").appendChild(fim);
    $(".lista").scrollTop = rolagem;
    if (sel === "inicio") return desenhaInicio();
    if (sel === "fim") return desenhaFim();
    desenhaPergunta(PERG.find(q => q.id === sel));
  }

  let ABERTURA = null;
  async function desenhaInicio() {
    const palco = $("#palco");
    if (!ABERTURA) ABERTURA = (await dados("abertura")).html;
    const comecou = PERG.some(q => estado(q) !== "pronta");
    palco.innerHTML = `<div class="eyebrow"><b>Abertura</b> do incidente, CTF guiado da Aula 05</div><h1>Do vazamento à infecção</h1>
      <div class="caixa" style="margin-bottom:18px"><p>Você faz parte da equipe de resposta a incidentes do Laboratório Vereda. Terça-feira, 08/12/2026, 08h52, este chamado cai na sua fila.</p>
      <p class="mut" style="font-size:13px">O relógio do caso está parado em <b>08/12/2026</b>. Todas as datas da investigação contam a partir desse dia, não da data em que você faz o CTF. Os apelidos, as amostras de malware, os sandboxes e as notícias são reais. A empresa, as pessoas, os registros e o crime são simulados.</p>
      <p>Leia tudo com calma, sem cronômetro. A investigação começa confirmando o fato e anda para trás, de pista em pista, até a infecção e o escopo completo. Cada resposta é um pivô para a próxima pergunta.</p></div>
      ${ABERTURA}
      <h2>Regras</h2><ul class="regras">
      <li>A pergunta, as evidências e os painéis só abrem quando você clica em <b>Iniciar</b>. O cronômetro começa nesse momento.</li>
      <li>Resposta certa dentro do prazo vale os pontos da pergunta. Errar não tira ponto.</li>
      <li>Em cada pergunta você escolhe fazer <b>sozinho</b> ou <b>guiado</b>. O guiado mostra o caminho passo a passo, sem a resposta, e vale os mesmos pontos. A escolha é sua e pode mudar durante a pergunta.</li>
      <li>Cada dica custa ${PENA_DICA * 100}% dos pontos da pergunta.</li>
      <li>Se o tempo acabar, ou se você desistir, a resposta aparece e vale zero. Assim você segue para a próxima.</li>
      <li>Toda pergunta pode ser resolvida sem comando, pelos painéis e por páginas públicas. No modo guiado aparecem também os comandos, que são o caminho mais rápido.</li>
      <li>Não acesse os IPs e domínios dos registros. Para saber mais de uma amostra, use só o Triage e o MalwareBazaar. O fórum é simulado e fica dentro do CTF. Não procure fóruns reais.</li></ul>
      <div class="acoes"><button class="pri" id="ir">${comecou ? "Voltar às perguntas" : "Começar pela pergunta " + PERG[0].n}</button></div>`;
    $("#ir").onclick = () => { sel = null; desenhaCentral(); };
    const F = await dados("forum");
    const cap = $("#forum-captura");
    if (cap) cap.innerHTML = `<div class="mb captura">${mbTopo(F, true)}${mbThread(F, F.threads[F.foco], true)}</div>`;
  }

  function caixaAmostra(a) {
    return `<div class="amostra"><div class="am-cab"><span class="am-tag">Amostra real</span><b class="mono">${esc(a.arquivo)}</b></div>
      <div class="am-orig">${esc(a.origem)}</div>
      <a class="am-baixar" href="${esc(a.url)}" rel="noopener noreferrer"><span class="ic">ZIP</span><span><b>Baixar a amostra</b><br><span class="mono">${esc(a.zip)}</span></span></a>
      <div class="cmd"><div class="rot">ou no terminal do REMnux</div><pre title="click to copy">curl -LO ${esc(a.url)}
7z x -pinfected ${esc(a.zip)}</pre></div>
      <div class="am-lin"><span class="k">no GitHub</span><a href="${esc(a.pasta)}" target="_blank" rel="noopener noreferrer">pasta das amostras e LEIA-ME</a></div>
      <div class="am-lin"><span class="k">senha do zip</span><code class="copia" title="click to copy">infected</code></div>
      <div class="am-av">Baixe e extraia só no REMnux. Não execute.</div></div>`;
  }
  function fontes(q) {
    const links = q.paineis.map(linkPainel).join("") + q.externos.map(x => `<a class="btn ext" href="${esc(x.u)}" target="_blank" rel="noopener noreferrer">${esc(x.t)}</a>`).join("")
      + (q.arquivos || []).map(x => `<a class="btn arq" href="${esc(x.u)}" download>${esc(x.t)}</a>`).join("");
    const vazio = !links && !q.amostra;
    return `<div class="caixa fontes"><h4>Fontes desta pergunta</h4>${vazio ? '<div class="mut">Tudo o que você precisa está no texto da pergunta e na Abertura do incidente.</div>' : ""}${links ? `<div class="links">${links}</div>` : ""}${q.amostra ? `<div style="margin-top:12px">${caixaAmostra(q.amostra)}</div>` : ""}</div>`;
  }
  function blocoComandos(q, solto) {
    if (!q.comandos.length) return solto ? "" : '<div class="guia-cmd"><h5>Com comando</h5><div class="mut">Esta pergunta não precisa de comando.</div></div>';
    const c = q.comandos.map(c => `<div class="cmd"><div class="rot">${esc(c.rotulo)}</div><pre title="click to copy">${esc(c.cmd)}</pre></div>`).join("");
    return solto ? `<div class="caixa" style="margin-top:14px"><h4 class="sec-t">Com comando</h4>${c}</div>` : `<div class="guia-cmd"><h5>O mesmo caminho no terminal</h5>${c}</div>`;
  }
  function linkPainel(id) { const p = PAINEIS.find(x => x.id === id); return `<a class="btn" href="?p=${id}" target="_blank">${esc(p.nome)}</a>`; }

  function desenhaPergunta(q) {
    const palco = $("#palco"), st = estado(q), R = E.q[q.id] || {};
    const cab = `<div class="eyebrow"><b>Pergunta ${q.n}</b>${q.bonus ? ", bônus" : ""}${q.topico ? ", " + esc(q.topico.toLowerCase()) : ""}</div><h1>${esc(q.titulo)}</h1>
      <div class="metas"><span>Prazo <b>${q.minutos} min</b></span><span>Vale <b>${q.pontos} pontos</b></span><span>Dicas <b>${q.dicas_n}</b>, −${PENA_DICA * 100}% cada</span></div>`;
    if (st === "pronta") {
      const abre = q.paineis.length ? q.paineis.map(id => PAINEIS.find(p => p.id === id).nome).join(", ") : "nenhum painel, só fontes externas";
      palco.innerHTML = cab + `<div class="caixa"><p>Ao iniciar, abrem a evidência, a pergunta e ${q.paineis.length ? "os painéis <b>" + esc(abre) + "</b>" : esc(abre)}.</p><p>O cronômetro de ${q.minutos} minutos começa na hora.</p></div>
        <div class="modo-esc"><div class="modo-tit">Como você quer fazer esta pergunta?</div>
          <div class="modo-ops"><button class="pri" id="ini">Iniciar sozinho</button><button id="ini-g">Iniciar guiado</button></div>
          <div class="ajuda">O guiado mostra o caminho, passo a passo, sem dar a resposta. Vale os mesmos pontos. Dá para ligar ou desligar durante a pergunta.</div></div>
        <div class="acoes">${q.bonus ? '<button class="sec" id="pular">Pular bônus</button>' : ""}</div>`;
      $("#ini").onclick = () => iniciar(q, false);
      $("#ini-g").onclick = () => iniciar(q, true);
      if (q.bonus) $("#pular").onclick = () => { E.q[q.id] = { estado: "pulada", ganho: 0 }; salvar(); sel = null; desenhaTopo(); desenhaCentral(); };
      return;
    }
    if (st === "pulada") { palco.innerHTML = cab + `<div class="resultado zero"><div class="rot">Bônus pulado</div></div>`; return; }
    let corpo = cab;
    if (st === "ativa") corpo += `<div class="modo-chave"><span>Modo</span><button id="m-so" class="${R.guiado ? "" : "on"}">Sozinho</button><button id="m-gu" class="${R.guiado ? "on" : ""}">Guiado</button><span class="ajuda" style="margin:0">sem perda de pontos</span></div>`;
    if (st === "ativa") corpo += `<div class="relogio" id="relogio"><div class="barra"><i id="barra"></i></div><span class="tempo" id="tempo"></span></div>`;
    corpo += `<div class="caixa relato">${q.contexto}</div>`;
    corpo += `<div class="pergunta">${esc(q.pergunta)}</div><div class="formato">Resposta: ${esc(q.formato)}</div>`;
    if (st === "ativa") {
      if (q.itens?.length) corpo += `<ol class="ordem" id="ordem">${itensNaOrdem(q).map(o => `<li draggable="true" data-v="${o.v}"><span class="pega" title="arraste">⠿</span><span class="txt">${esc(o.t)}</span><span class="setas"><button type="button" class="up" title="subir">▲</button><button type="button" class="dn" title="descer">▼</button></span></li>`).join("")}</ol><div class="resp"><button class="pri" id="env">Responder</button></div>`;
      else if (q.opcoes.length) corpo += `<div class="opcoes">${q.opcoes.map(o => `<label><input type="radio" name="op" value="${o.v}"><span><b>${o.v})</b> ${esc(o.t)}</span></label>`).join("")}</div><div class="resp"><button class="pri" id="env">Responder</button></div>`;
      else corpo += `<div class="resp"><input type="text" id="resp" autocomplete="off" spellcheck="false" placeholder="sua resposta"><button class="pri" id="env">Responder</button></div>`;
      corpo += `<div class="retorno" id="ret"></div>`;
      if (R.guiado) corpo += `<div class="guia"><h4>Modo guiado, passo a passo</h4><ol>${(R.guia || []).map(p => `<li>${p}</li>`).join("") || "<li>carregando…</li>"}</ol>${blocoComandos(q)}</div>`;
    } else {
      const ok = st === "certa";
      corpo += `<div class="resultado ${ok ? "ok" : "zero"}"><div class="rot">${ok ? "Certo, " + R.ganho + " pontos" : (R.motivo === "tempo" ? "Tempo esgotado, 0 pontos" : "Resposta revelada, 0 pontos")}</div>
        <div class="val">${esc(R.resposta)}</div><div>${R.explica || ""}</div></div>`;
      if (ok && R.codigo) corpo += `<div class="caixa ctfd"><h4>Código para pontuar no CTFd</h4><div class="cmd"><pre title="clique para copiar">${esc(R.codigo)}</pre></div><div>Clique no código para copiar e cole no desafio <b>${esc(q.n)}</b> do <a href="${CTFD}" target="_blank" rel="noopener">CTFd da turma</a>.</div></div>`;
      if (R.passos?.length) corpo += `<div class="passos"><h4>Como resolver</h4><ol>${R.passos.map(p => `<li>${p}</li>`).join("")}</ol></div>`;
      const prox = PERG[PERG.indexOf(q) + 1];
      corpo += `<div class="acoes"><button class="pri" id="prox">${prox ? "Próxima pergunta" : "Ver placar"}</button></div>`;
    }
    corpo += fontes(q);
    if (st !== "ativa") corpo += blocoComandos(q, true);
    if (st === "ativa") {
      corpo += `<div class="dicas" id="dicas"></div><div id="dicas-txt"></div>
        <div class="acoes" style="margin-top:26px"><button class="sec" id="desistir">Desistir e ver a resposta</button></div>`;
    }
    palco.innerHTML = corpo;
    if (st === "ativa") {
      const enviar = () => responder(q);
      $("#env").onclick = enviar;
      ligaOrdem(q);
      $("#resp")?.addEventListener("keydown", e => { if (e.key === "Enter") enviar(); });
      $("#resp")?.focus();
      desenhaDicas(q);
      $("#m-so").onclick = () => modo(q, false);
      $("#m-gu").onclick = () => modo(q, true);
      $("#desistir").onclick = () => confirma($("#desistir"), "Confirmar: ver a resposta e ficar com zero", () => revelar(q, "desistiu"));
      relogio(q);
    } else {
      $("#prox").onclick = () => { const p = PERG[PERG.indexOf(q) + 1]; sel = p ? p.id : "fim"; desenhaCentral(); };
    }
  }

  function confirma(btn, texto, acao) {
    if (btn.dataset.conf) return acao();
    btn.dataset.conf = 1; const orig = btn.textContent; btn.textContent = texto; btn.classList.add("pri");
    setTimeout(() => { if (btn.isConnected) { delete btn.dataset.conf; btn.textContent = orig; btn.classList.remove("pri"); } }, 4000);
  }

  function desenhaDicas(q) {
    const R = E.q[q.id], cx = $("#dicas"), txt = $("#dicas-txt");
    cx.innerHTML = ""; txt.innerHTML = "";
    (R.dicas || []).forEach((t, i) => txt.appendChild(h(`<div class="dica"><b>Dica ${i + 1}.</b> ${esc(t)}</div>`)));
    const usadas = (R.dicas || []).length;
    if (usadas < q.dicas_n) {
      const b = h(`<button>Ver dica ${usadas + 1} (−${Math.round(q.pontos * PENA_DICA)} pontos)</button>`);
      b.onclick = () => confirma(b, `Confirmar: dica ${usadas + 1}, −${Math.round(q.pontos * PENA_DICA)} pontos`, async () => {
        const r = await get(`/api/dica?q=${q.id}&n=${usadas}`);
        R.dicas = (R.dicas || []).concat(r.texto || "(sem dica)"); salvar(); desenhaDicas(q);
      });
      cx.appendChild(b);
    }
    const vale = valeAgora(q);
    cx.appendChild(h(`<span style="color:var(--muted);font-size:13px">Agora vale ${vale} pontos</span>`));
  }
  function valeAgora(q) { const d = (E.q[q.id]?.dicas || []).length; return Math.max(0, Math.round(q.pontos * (1 - PENA_DICA * d))); }

  async function iniciar(q, guiado) {
    const outra = ativa();
    if (outra && outra.id !== q.id) return aviso("Termine a pergunta " + outra.n + " antes");
    E.q[q.id] = { estado: "ativa", inicio: Date.now(), dicas: [] };
    for (const p of q.paineis) E.paineis[p] = true;
    if (q.lab) E.lab[q.lab] = true;
    salvar(); desenhaTopo();
    if (guiado) return modo(q, true);
    desenhaCentral();
  }
  async function modo(q, guiado) {
    const R = E.q[q.id];
    const resp = $("#resp")?.value;
    R.guiado = guiado;
    if (guiado) { R.usou_guia = true; if (!R.guia) R.guia = (await get(`/api/guia?q=${q.id}`)).passos || []; }
    salvar(); desenhaCentral();
    if (resp && $("#resp")) $("#resp").value = resp;
  }

  const ORD = {};
  function itensNaOrdem(q) {
    const o = ORD[q.id]; if (!o) return q.itens;
    return o.map(v => q.itens.find(i => i.v === v)).filter(Boolean);
  }
  function ligaOrdem(q) {
    const ol = $("#ordem"); if (!ol) return;
    let arrastado = null;
    const guarda = () => { ORD[q.id] = $$("li", ol).map(li => li.dataset.v); };
    ol.addEventListener("drop", e => { e.preventDefault(); guarda(); });
    ol.addEventListener("dragstart", e => { arrastado = e.target.closest("li"); arrastado?.classList.add("arr"); e.dataTransfer.effectAllowed = "move"; });
    ol.addEventListener("dragend", () => { arrastado?.classList.remove("arr"); arrastado = null; guarda(); });
    ol.addEventListener("dragover", e => {
      e.preventDefault(); if (!arrastado) return;
      const alvo = e.target.closest("li"); if (!alvo || alvo === arrastado) return;
      const r = alvo.getBoundingClientRect();
      ol.insertBefore(arrastado, e.clientY > r.top + r.height / 2 ? alvo.nextSibling : alvo);
    });
    ol.addEventListener("click", e => {
      const li = e.target.closest("li"); if (!li) return;
      if (e.target.closest(".up") && li.previousElementSibling) ol.insertBefore(li, li.previousElementSibling);
      if (e.target.closest(".dn") && li.nextElementSibling) ol.insertBefore(li.nextElementSibling, li);
      guarda();
    });
  }
  async function responder(q) {
    let v;
    if (q.itens?.length) v = $$("#ordem li").map(li => li.dataset.v).join(",");
    else if (q.opcoes.length) v = document.querySelector('input[name="op"]:checked')?.value;
    else v = $("#resp").value;
    if (!v || !v.trim()) return;
    const r = await post("/api/responder", { q: q.id, resposta: v });
    if (r.certo) {
      E.q[q.id] = Object.assign(E.q[q.id], { estado: "certa", ganho: valeAgora(q), codigo: r.codigo, resposta: r.resposta, explica: r.explica, passos: r.passos, fim: Date.now() });
      salvar(); clearInterval(tique); desenhaTopo(); desenhaCentral();
      $(".resultado")?.scrollIntoView({ block: "nearest" });
    } else {
      const ret = $("#ret"); ret.className = "retorno erro"; ret.textContent = "Ainda não. Confira o formato da resposta e tente de novo.";
    }
  }
  async function revelar(q, motivo) {
    const r = await post("/api/revelar", { q: q.id });
    E.q[q.id] = Object.assign(E.q[q.id] || {}, { estado: "revelada", ganho: 0, resposta: r.resposta, explica: r.explica, passos: r.passos, motivo, fim: Date.now() });
    salvar(); clearInterval(tique); desenhaTopo(); desenhaCentral();
    $(".resultado")?.scrollIntoView({ block: "nearest" });
  }
  function relogio(q) {
    clearInterval(tique);
    const fim = E.q[q.id].inicio + q.minutos * 60000;
    const passo = () => {
      const resta = fim - Date.now();
      if (resta <= 0) { clearInterval(tique); return revelar(q, "tempo"); }
      const s = Math.ceil(resta / 1000);
      const t = $("#tempo"), b = $("#barra"), rel = $("#relogio");
      if (!t) return clearInterval(tique);
      t.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
      b.style.width = (100 * resta / (q.minutos * 60000)) + "%";
      rel.classList.toggle("pouco", s <= 60);
    };
    passo(); tique = setInterval(passo, 1000);
  }

  function desenhaFim() {
    const linhas = PERG.map(q => { const R = E.q[q.id] || {}; const st = estado(q);
      return `<tr><td>${q.n}</td><td>${esc(q.titulo)}${q.bonus ? " (bônus)" : ""}</td><td>${{ certa: "certa", revelada: R.motivo === "tempo" ? "tempo esgotado" : "revelada", pulada: "pulada" }[st] || "-"}</td><td>${R.usou_guia ? "guiado" : (st === "pulada" ? "-" : "sozinho")}</td><td class="n">${(R.dicas || []).length}</td><td class="mono">${R.codigo ? `<span class="copia" title="clique para copiar">${esc(R.codigo)}</span>` : "-"}</td><td class="n mono">${duracao(q)}</td><td class="n">${R.ganho || 0}</td></tr>`; }).join("");
    $("#palco").innerHTML = `<div class="eyebrow"><b>Fim</b> do incidente</div><h1>Placar</h1><div class="total">${total()} <span style="font-size:16px;color:var(--muted);font-weight:400">pontos · máximo sem bônus ${maximo()}</span></div>
      <table class="fim-tab"><tr><th>#</th><th>Pergunta</th><th>Situação</th><th>Modo</th><th>Dicas</th><th>Código do CTFd</th><th style="text-align:right">Tempo</th><th style="text-align:right">Pontos</th></tr>${linhas}<tr class="soma"><td></td><td>Total</td><td></td><td></td><td></td><td></td><td class="n mono">${mmss(tempoTotal())}</td><td class="n">${total()}</td></tr></table>
      <div class="acoes"><button class="pri" id="ver-rel">Ver o relatório do incidente</button></div>
      <h2>Relatório em 5 linhas</h2><div class="formato">Conclusão primeiro. O texto fica só neste navegador.</div>
      <textarea id="rel" style="width:100%;min-height:150px">${esc(E.relatorio || "")}</textarea>
      <div class="acoes"><button id="zerar" class="sec">Recomeçar do zero</button></div>`;
    $("#rel").oninput = e => { E.relatorio = e.target.value; salvar(); };
    $("#ver-rel").onclick = () => desenhaRelatorio();
    $("#zerar").onclick = () => confirma($("#zerar"), "Clique de novo para apagar tudo", zerarTudo);
  }

  // tempo real gasto em cada pergunta, do início ao fim (pulada não conta)
  const mmss = ms => { const t = Math.max(0, Math.round(ms / 1000)); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`; };
  const gasto = q => { const R = E.q[q.id]; return R && R.inicio && R.fim ? Math.min(R.fim - R.inicio, q.minutos * 60000 + 999) : 0; };
  const duracao = q => gasto(q) ? `${mmss(gasto(q))} <span class="mut">de ${q.minutos}:00</span>` : '<span class="mut">-</span>';
  const tempoTotal = () => PERG.reduce((s, q) => s + gasto(q), 0);

  async function desenhaRelatorio() {
    const palco = $("#palco");
    palco.innerHTML = '<div class="mut">carregando o relatório…</div>';
    const r = await get("/api/relatorio");
    palco.innerHTML = `<div class="acoes rel-acoes"><button class="sec" id="rel-volta">Voltar ao placar</button><button class="sec" id="rel-imp">Imprimir ou salvar em PDF</button></div>${r.html || '<div class="retorno erro">O servidor não devolveu o relatório. Reinicie o CTF e tente de novo.</div>'}`;
    $("#rel-volta").onclick = () => desenhaFim();
    $("#rel-imp").onclick = () => window.print();
    window.scrollTo(0, 0);
  }

  // ------------------------------------------------------------ tabela com filtros (Portal, Firewall, EDR)
  const OPS = [["eq", "equals"], ["ne", "not equals"], ["ct", "contains"], ["nc", "not contains"], ["sw", "starts with"], ["gt", "greater than"], ["lt", "less than"], ["vz", "is empty"], ["nv", "is not empty"]];
  function testa(v, op, x) {
    const s = String(v ?? ""), l = s.toLowerCase(), xl = String(x ?? "").toLowerCase().trim();
    const num = xl !== "" && !isNaN(Number(xl)) && !isNaN(Number(s)) && s !== "";
    switch (op) {
      case "eq": return l === xl; case "ne": return l !== xl;
      case "ct": return l.includes(xl); case "nc": return !l.includes(xl);
      case "sw": return l.startsWith(xl);
      case "gt": return s !== "" && (num ? Number(s) > Number(xl) : l > xl);
      case "lt": return s !== "" && (num ? Number(s) < Number(xl) : l < xl);
      case "vz": return s === ""; case "nv": return s !== "";
    }
    return true;
  }
  function csv(linhas, campos) {
    const q = v => { const s = String(v ?? ""); return /[;"\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
    return "\ufeff" + [campos.join(";")].concat(linhas.map(r => campos.map(c => q(r[c])).join(";"))).join("\r\n");
  }
  function baixa(nome, texto) { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([texto], { type: "text/csv;charset=utf-8" })); a.download = nome; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); }

  function tabela(alvo, linhas, campos, nomeArquivo) {
    let ord = null, desc = false, lim = 200, marcada = -1;
    const draw = (rows) => {
      if (ord) rows = rows.slice().sort((a, b) => { const x = a[ord], y = b[ord]; const n = typeof x === "number" && typeof y === "number"; const c = n ? x - y : String(x ?? "").localeCompare(String(y ?? "")); return desc ? -c : c; });
      alvo.innerHTML = "";
      const w = h(`<div class="tabwrap"><table class="t"><thead><tr>${campos.map(c => `<th data-c="${esc(c)}">${esc(c)}${ord === c ? `<span class="ord">${desc ? " ↓" : " ↑"}</span>` : ""}</th>`).join("")}</tr></thead><tbody></tbody></table></div>`);
      const tb = $("tbody", w);
      rows.slice(0, lim).forEach((r, i) => {
        const tr = document.createElement("tr");
        tr.innerHTML = campos.map(c => `<td class="${/sha256|md5|sha1/i.test(c) ? "hash" : ""}" title="${esc(r[c])}">${esc(r[c])}</td>`).join("");
        tr.onclick = () => {   // o detalhe abre logo abaixo da linha, com todos os campos inteiros
          const prox = tr.nextElementSibling, aberto = prox && prox.classList.contains("det-row");
          $$(".det-row", tb).forEach(x => x.remove()); [...tb.children].forEach(x => x.classList.remove("sel"));
          if (aberto) return;
          marcada = i; tr.classList.add("sel");
          const dr = document.createElement("tr"); dr.className = "det-row";
          dr.innerHTML = `<td colspan="${campos.length}"><div class="detalhe">${Object.keys(r).map(k => `<div><span class="k">${esc(k)}</span><span class="copia" title="click to copy">${esc(r[k]) || '<span class="mut">(empty)</span>'}</span></div>`).join("")}</div></td>`;
          tr.after(dr);
        };
        tb.appendChild(tr);
      });
      $$("th", w).forEach(th => th.onclick = () => { const c = th.dataset.c; if (ord === c) desc = !desc; else { ord = c; desc = false; } draw(rows); });
      alvo.appendChild(w);
      if (rows.length > lim) { const b = h(`<button class="mais">Show more (${rows.length - lim} remaining)</button>`); b.onclick = () => {   // mostrar mais não volta ao topo: guarda a rolagem da tabela e da página
          const tw = $(".tabwrap", alvo), y = window.scrollY, ty = tw ? tw.scrollTop : 0, hAlvo = alvo.offsetHeight;
          alvo.style.minHeight = hAlvo + "px"; lim += 500; draw(rows);
          const nt = $(".tabwrap", alvo); if (nt) nt.scrollTop = ty; window.scrollTo(0, y); alvo.style.minHeight = "";
        }; alvo.appendChild(b); }
      if (!rows.length) alvo.appendChild(h(`<div class="ajuda" style="padding:12px">No records match these filters.</div>`));
    };
    return { draw, csv: (rows) => baixa(nomeArquivo, csv(rows, campos)) };
  }
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  function painelFiltro(alvo, linhas, campos, nomeArquivo, padrao, tempo) {
    // tempo: função que devolve "AAAA-MM-DD hh:mm:ss" de uma linha; liga a barra Time range
    const faixa = tempo ? `<div class="trange"><span class="tr-t">Time range</span><label>From <input type="datetime-local" step="1" id="t0"></label><label>To <input type="datetime-local" step="1" id="t1"></label>
      <button class="sec" id="tlimpa">Any time</button><span class="ajuda" style="margin:0">day and time, local time of the device</span></div>` : "";
    const box = h(`<div><div class="filtros">${faixa}<div id="fl"></div><div class="fbar"><button id="add">+ Add filter</button><button class="pri" id="apl">Apply</button><button class="sec" id="limpa">Clear</button><button class="sec" id="exp">Export CSV</button><span class="cont" id="cont"></span></div></div><div id="res"></div></div>`);
    alvo.appendChild(box);
    const fl = $("#fl", box), T = tabela($("#res", box), linhas, campos, nomeArquivo);
    let atuais = linhas;
    const nova = (c = campos[0], o = "eq", v = "") => {
      const r = h(`<div class="frow"><span class="e">${fl.children.length ? "AND" : ""}</span><select class="c">${campos.map(x => `<option ${x === c ? "selected" : ""}>${esc(x)}</option>`).join("")}</select>
        <select class="o">${OPS.map(([k, t]) => `<option value="${k}" ${k === o ? "selected" : ""}>${t}</option>`).join("")}</select><input type="text" class="v" value="${esc(v)}" placeholder="value" spellcheck="false"><button class="x" title="remove">✕</button></div>`);
      $(".x", r).onclick = () => { r.remove(); [...fl.children].forEach((x, i) => $(".e", x).textContent = i ? "AND" : ""); };
      $(".v", r).addEventListener("keydown", e => { if (e.key === "Enter") aplica(); });
      fl.appendChild(r);
    };
    const aplica = () => {
      const fs = [...fl.children].map(r => [$(".c", r).value, $(".o", r).value, $(".v", r).value]);
      const norm = x => x ? x.replace("T", " ") + (x.length === 16 ? ":00" : "") : "";
      const a0 = tempo ? norm($("#t0", box).value) : "", a1 = tempo ? norm($("#t1", box).value) : "";
      atuais = linhas.filter(l => fs.every(([c, o, v]) => (o !== "vz" && o !== "nv" && v.trim() === "") || testa(l[c], o, v))
        && (!a0 || tempo(l) >= a0) && (!a1 || tempo(l) <= a1));
      $("#cont", box).textContent = `${atuais.length.toLocaleString("en-US")} of ${linhas.length.toLocaleString("en-US")} records`;
      T.draw(atuais);
    };
    (padrao || [[campos[0], "ct", ""]]).forEach(p => nova(...p));
    $("#add", box).onclick = () => nova();
    $("#apl", box).onclick = aplica;
    $("#limpa", box).onclick = () => { fl.innerHTML = ""; nova(); if (tempo) { $("#t0", box).value = ""; $("#t1", box).value = ""; } aplica(); };
    if (tempo) { ["#t0", "#t1"].forEach(id => $(id, box).addEventListener("keydown", e => { if (e.key === "Enter") aplica(); })); $("#tlimpa", box).onclick = () => { $("#t0", box).value = ""; $("#t1", box).value = ""; aplica(); }; }
    $("#exp", box).onclick = () => T.csv(atuais);
    aplica();
  }

  // ------------------------------------------------------------ painéis
  const DESC = {
    forum: ["Fórum", "NULLPOINT · fórum underground simulado, no estilo MyBB · o apelido do vendedor é real, os outros usuários foram inventados para o caso"],
    pgp: ["PGP", "verificador de assinatura OpenPGP · a saída imita a do gpg"],
    portal: ["Portal · auditoria", "audit trail do portal de atendimento · cada ação de cada usuário, com origem, ASN e forma de login · filtros não diferenciam maiúsculas"],
    busca: ["Busca de logs", "serviço de monitoramento de stealer logs assinado pela empresa · simulado"],
    edr: ["EDR", "eventos das estações · processos, arquivos criados e conexões · SHA-256 só fora de C:\\Windows e C:\\Program Files"],
    firewall: ["Firewall", "tráfego de saída para a internet · campos no padrão FortiGate · srcname é a máquina de origem"],
    lab: ["Laboratório", "capturas da análise básica feitas pelo professor no REMnux · as mesmas que você obtém com os comandos"],
  };
  const CACHE = {};
  async function dados(nome) { return CACHE[nome] || (CACHE[nome] = await get("/dados/" + nome + ".json")); }

  async function desenhaPainel() {
    const raiz = $("#raiz"); raiz.innerHTML = "";
    const [tit, desc] = DESC[pagina] || ["?", ""];
    document.title = tit + " · Laboratório Vereda";
    $("#sub").textContent = tit.toLowerCase();
    const p = h(`<div class="painel"><div class="painel-cab"><h1>${esc(tit)}</h1><span class="desc">${esc(desc)}</span></div><div id="conteudo"></div></div>`);
    raiz.appendChild(p);
    const c = $("#conteudo", p);
    if (!E.paineis[pagina]) {
      const quem = PERG.filter(q => q.paineis.includes(pagina)).map(q => q.n).join(", ");
      c.appendChild(h(`<div class="trava-box"><h2>Painel bloqueado</h2><p>Ele abre quando você inicia a pergunta ${esc(quem)} na Central.</p><p><a href="./">Ir para a Central</a></p></div>`));
      return;
    }
    if (pagina === "portal") { const d = await dados("portal"); painelFiltro(c, d, Object.keys(d[0]), "portal_audit_trail.csv", [["user", "eq", ""]], r => r.timestamp); }
    if (pagina === "firewall") { const d = await dados("firewall"); painelFiltro(c, d, Object.keys(d[0]), "firewall_trafego.csv", [["srcname", "eq", ""]], r => r.date + " " + r.time); }
    if (pagina === "edr") return painelEDR(c);
    if (pagina === "busca") return painelBusca(c);
    if (pagina === "lab") return painelLab(c);
    if (pagina === "forum") return painelForum(c);
    if (pagina === "pgp") return painelPGP(c);
  }

  async function painelEDR(c) {
    const d = await dados("edr");
    const tabs = Object.keys(d);
    const modos = h(`<div class="modos"><button class="on" data-m="f">Filter mode</button><button data-m="k">Advanced hunting (KQL)</button></div>`);
    c.appendChild(modos);
    const area = h(`<div></div>`); c.appendChild(area);
    const filtro = () => {
      area.innerHTML = "";
      const top = h(`<div style="margin-top:12px">Table <select id="tab">${tabs.map(t => `<option>${t}</option>`).join("")}</select></div>`);
      area.appendChild(top);
      const box = h(`<div></div>`); area.appendChild(box);
      const monta = () => { box.innerHTML = ""; const t = $("#tab", top).value; painelFiltro(box, d[t], Object.keys(d[t][0]), t + ".csv", [["DeviceName", "eq", ""]], r => r.Timestamp); };
      $("#tab", top).onchange = monta; monta();
    };
    const KQL_ANTIGA = 'DeviceProcessEvents\n| where DeviceName == "FIN-NB02"\n| project Timestamp, FileName, ProcessCommandLine, InitiatingProcessFileName\n| take 50';
    const kqlInicial = () => (!E.kql || E.kql === KQL_ANTIGA) ? "DeviceProcessEvents\n| take 50" : E.kql;
    const kql = () => {
      area.innerHTML = "";
      const k = h(`<div style="margin-top:12px"><textarea class="kql" id="q" spellcheck="false">${esc(kqlInicial())}</textarea>
        <div class="fbar" style="margin-top:8px"><button class="pri" id="run">Run query (Ctrl+Enter)</button><button class="sec" id="exp">Export CSV</button><span class="cont" id="cont"></span></div>
        <div class="ajuda">Tables: ${tabs.join(", ")}. Operators: where, project, sort by, take, distinct, summarize count() by. Conditions: == != contains !contains startswith endswith in &gt; &lt; &gt;= &lt;=, and, or. Time window: <code>where Timestamp &gt;= "2026-11-18 13:00" and Timestamp &lt;= "2026-11-18 15:00"</code></div>
        <div class="erro-kql" id="err"></div><div id="res" style="margin-top:10px"></div></div>`);
      area.appendChild(k);
      let ult = null;
      const roda = () => {
        $("#err", k).textContent = ""; E.kql = $("#q", k).value; salvar();
        try { const r = KQL($("#q", k).value, d); ult = r; $("#cont", k).textContent = `${r.linhas.length.toLocaleString("en-US")} results`; tabela($("#res", k), r.linhas, r.campos, "consulta.csv").draw(r.linhas); }
        catch (e) { $("#err", k).textContent = "Error: " + e.message; }
      };
      $("#run", k).onclick = roda;
      $("#q", k).addEventListener("keydown", e => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); roda(); } });
      $("#exp", k).onclick = () => ult && baixa("consulta.csv", csv(ult.linhas, ult.campos));
      roda();
    };
    $$("button", modos).forEach(b => b.onclick = () => { $$("button", modos).forEach(x => x.classList.toggle("on", x === b)); b.dataset.m === "f" ? filtro() : kql(); });
    filtro();
  }

  function painelBusca(c) {
    const f = h(`<div><div class="busca-form"><input type="text" id="q" placeholder="domain, e-mail, username or computer name" spellcheck="false"><button class="pri" id="ir">Search</button></div>
      <div class="ajuda" id="api"></div><div id="res" style="margin-top:14px"></div></div>`);
    c.appendChild(f);
    const busca = async () => {
      const q = $("#q", f).value.trim(); if (!q) return;
      $("#api", f).innerHTML = `Same search via API: <code class="copia">curl "${location.origin}/api/v1/search?q=${esc(encodeURIComponent(q))}"</code>`;
      const res = $("#res", f); res.innerHTML = '<div class="ajuda">searching…</div>';
      let r;
      try { r = await get("/api/v1/search?q=" + encodeURIComponent(q)); }
      catch (e) { res.innerHTML = `<div class="retorno erro">The search service did not answer (${esc(e.message)}). Check that the CTF server is running and try again.</div>`; return; }
      res.innerHTML = "";
      if (r.error) { res.innerHTML = `<div class="retorno erro">${esc(r.error)}</div>`; return; }
      res.appendChild(h(`<div class="ajuda">${r.total} result(s) for <code>${esc(r.query)}</code> · newest first · click a result to expand</div>`));
      const sem = v => v ? esc(v) : '<span class="mut">unknown</span>';
      for (const l of r.results) {
        const el = h(`<div class="res-log"><div class="res-cab"><div class="l1"><span class="seta">▸</span><span class="id">${esc(l.id)}</span><span>${esc(l.family)}</span><span class="meta">log_date ${sem(l.log_date)} · published ${esc(l.published)} · ${esc(l.source)} · ${sem(l.country)}</span></div>
          <div class="meta" style="margin-top:4px">${sem(l.computer_name)} · ${l.matched_credentials.length} of ${l.credentials_total} credential(s) match: ${l.matched_credentials.map(x => esc(x.username) + " @ " + esc(x.url.replace(/^https?:\/\//, "").replace(/\/$/, ""))).join(" · ") || "-"}</div></div>
          <div class="res-corpo" hidden></div></div>`);
        $(".res-cab", el).onclick = () => alterna(el, l.id);
        res.appendChild(el);
      }
    };
    const alterna = async (el, id) => {
      const corpo = $(".res-corpo", el), aberto = !corpo.hidden;
      el.classList.toggle("aberto", !aberto); corpo.hidden = aberto;
      if (aberto || corpo.dataset.ok) return;
      corpo.innerHTML = '<div class="ajuda">loading…</div>';
      let l;
      try { l = await get("/api/v1/logs/" + id); } catch (e) { corpo.innerHTML = `<div class="retorno erro">Could not load the log (${esc(e.message)}).</div>`; return; }
      const v = x => x ? esc(x) : "-";
      const campos = [["id", l.id], ["family", l.family], ["log_date", l.log_date], ["published", l.published], ["source", l.source], ["country", l.country], ["ip", l.ip], ["computer_name", l.computer_name], ["user_name", l.user_name], ["os", l.os]];
      corpo.innerHTML = `<div class="ficha"><div class="campos caixa">${campos.map(([k, x]) => `<div><span class="k">${k}</span><span class="copia">${v(x)}</span></div>`).join("")}</div>
        <div><div class="caixa" style="padding:10px 12px;margin-bottom:12px"><table class="t"><tr><th>url</th><th>username</th><th>password (masked)</th></tr>${l.credentials.map(x => `<tr><td>${esc(x.url)}</td><td>${esc(x.username)}</td><td>${esc(x.password)}</td></tr>`).join("")}</table></div>
        <div class="arq-tabs"></div><pre class="arq"></pre></div></div>`;
      corpo.dataset.ok = 1;
      const abas = $(".arq-tabs", corpo), arq = $(".arq", corpo);
      Object.keys(l.files).forEach((n, i) => { const b = h(`<button>${esc(n)}</button>`); b.onclick = () => { $$("button", abas).forEach(x => x.classList.remove("on")); b.classList.add("on"); arq.textContent = l.files[n]; }; abas.appendChild(b); if (!i) b.click(); });
    };
    $("#ir", f).onclick = busca;
    $("#q", f).addEventListener("keydown", e => { if (e.key === "Enter") busca(); });
  }

  async function painelLab(c) {
    const L = await dados("lab");
    const abas = h(`<div class="lab-abas"><button data-a="mixthree">Office2024_Ativador.exe</button><button data-a="dotnet">h0pK2fKQXKV.exe · .NET</button></div>`);
    c.appendChild(abas);
    const area = h(`<div></div>`); c.appendChild(area);
    const listaStrings = (alvo, arr, rot) => {
      const w = h(`<div class="caixa"><h4 class="sec-t">${rot}</h4><input type="text" placeholder="buscar nas strings" style="width:100%;margin-bottom:8px" spellcheck="false"><div class="ajuda" style="margin:0 0 6px"></div><div class="slist"></div></div>`);
      const inp = $("input", w), lst = $(".slist", w), cnt = $(".ajuda", w);
      const draw = () => {
        const t = inp.value.trim().toLowerCase();
        const sel = t ? arr.filter(s => s.toLowerCase().includes(t)) : arr;
        cnt.textContent = `${sel.length} de ${arr.length} strings`;
        lst.innerHTML = sel.slice(0, 800).map(s => { const e = esc(s); if (!t) return `<div>${e}</div>`; const i = s.toLowerCase().indexOf(t); return `<div>${esc(s.slice(0, i))}<mark>${esc(s.slice(i, i + t.length))}</mark>${esc(s.slice(i + t.length))}</div>`; }).join("");
      };
      inp.oninput = draw; draw(); alvo.appendChild(w);
    };
    const ident = (x) => `<div class="caixa"><h4 class="sec-t">Identificação</h4>
      <div class="detalhe" style="margin:0;border:none;padding:0;background:none"><div><span class="k">arquivo</span>${esc(x.arquivo)}</div><div><span class="k">tipo (file / diec)</span>${esc(x.tipo)}</div><div><span class="k">tamanho</span>${x.tamanho.toLocaleString("pt-BR")} bytes</div><div><span class="k">sha256</span><span class="copia">${esc(x.sha256)}</span></div>${x.entropia ? `<div><span class="k">entropia do arquivo</span>${x.entropia}</div>` : ""}${x.assembly ? `<div><span class="k">nome do assembly</span>${esc(x.assembly)}</div>` : ""}</div></div>`;
    const mostra = (a) => {
      $$("button", abas).forEach(b => b.classList.toggle("on", b.dataset.a === a));
      area.innerHTML = "";
      const x = L[a];
      if (a === "mixthree") {
        area.appendChild(h(ident(x)));
        const g = h(`<div class="lab-grid" style="margin-top:16px"><div><div class="caixa"><h4 class="sec-t">Seções e entropia (como no Detect It Easy)</h4>
          <table class="t"><tr><th>seção</th><th>tam. virtual</th><th>tam. bruto</th><th>entropia</th></tr>${x.secoes.map(s => `<tr><td>${esc(s.nome)}</td><td>${s.tam_virtual}</td><td>${s.tam_bruto}</td><td>${s.entropia}<span class="ent ${s.entropia > 7.2 ? "alta" : ""}" style="width:${Math.round(s.entropia * 9)}px"></span></td></tr>`).join("")}</table>
          <div class="ajuda">Acima de 7,2 costuma indicar dado compactado ou cifrado. Nenhuma seção chega lá, e os nomes são os de um compilador comum.</div></div>
          <div class="caixa" style="margin-top:16px"><h4 class="sec-t">Imports</h4>${Object.entries(x.imports).map(([dll, fs]) => `<details><summary class="mono">${esc(dll)} · ${fs.length}</summary><div class="slist" style="max-height:180px">${fs.map(f => `<div>${esc(f)}</div>`).join("")}</div></details>`).join("")}</div></div><div id="st"></div></div>`);
        area.appendChild(g); listaStrings($("#st", g), x.strings, "STRINGS (ASCII, 6+ caracteres)");
      } else {
        area.appendChild(h(ident(x)));
        const g = h(`<div class="lab-grid" style="margin-top:16px"><div><div class="caixa"><h4 class="sec-t">Tipos e métodos (árvore do ILSpy)</h4><input type="text" placeholder="buscar tipo ou método" style="width:100%;margin-bottom:8px" spellcheck="false"><div class="slist arv" id="arv"></div></div></div><div id="st"></div></div>`);
        area.appendChild(g);
        const arvore = Object.entries(x.arvore);
        const inp = $("input", g), arv = $("#arv", g);
        const draw = () => {
          const t = inp.value.trim().toLowerCase();
          arv.innerHTML = arvore.map(([ns, tipos]) => {
            const ts = tipos.filter(tp => !t || (ns + "." + tp.tipo + " " + tp.metodos.join(" ")).toLowerCase().includes(t));
            if (!ts.length) return "";
            return `<details ${t ? "open" : ""}><summary>${esc(ns || "(sem namespace)")}</summary>${ts.map(tp => `<details ${t ? "open" : ""} style="padding-left:14px"><summary>${esc(tp.tipo)}</summary>${tp.metodos.map(m => `<div class="m">${esc(m)}</div>`).join("")}</details>`).join("")}</details>`;
          }).join("") || '<div style="color:var(--muted)">nada encontrado</div>';
        };
        inp.oninput = draw; draw();
        listaStrings($("#st", g), x.strings, "STRINGS (ASCII, 6+ caracteres)");
      }
    };
    $$("button", abas).forEach(b => {
      if (!E.lab[b.dataset.a]) { b.disabled = true; b.title = "abre com a pergunta " + (b.dataset.a === "mixthree" ? "4" : "6"); }
      b.onclick = () => mostra(b.dataset.a);
    });
    const prim = $$("button", abas).find(b => !b.disabled);
    if (prim) mostra(prim.dataset.a);
  }

  // ------------------------------------------------------------ fórum simulado (estilo MyBB)
  const MES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const mesAno = d => MES[Number(d.slice(0, 2)) - 1] + " " + d.slice(6, 10);
  const repCls = r => r > 0 ? "pos" : r < 0 ? "neg" : "";
  const nick = (F, n, captura) => { const u = F.usuarios[n] || { grupo: "member" }; return captura ? `<span class="mb-n g-${u.grupo}">${esc(n)}</span>` : `<a href="#" class="mb-n g-${u.grupo}" data-perfil="${esc(n)}">${esc(n)}</a>`; };
  function mbTopo(F, captura) {
    return `<div class="mb-head"><span class="mb-logo">${esc(F.nome)}</span><span class="mb-url">${esc(F.dominio)}</span>
      <nav class="mb-menu">${captura ? "<span>Home</span><span>Search</span><span>Members</span><span>Upgrade</span>" : '<a href="#" data-ir="home">Home</a><a href="#" data-ir="busca">Search</a><span>Members</span><a href="#" data-ir="upgrade">Upgrade</a>'}</nav></div>`;
  }
  function mbUser(F, n, captura) {
    const u = F.usuarios[n];
    return `<div class="mb-user">${nick(F, n, captura)}<div class="mb-av" style="background:${u.av}">${esc(n[0].toUpperCase())}</div><div class="mb-rank r-${u.grupo}">${esc(u.rank)}</div>
      <dl><dt>Posts:</dt><dd>${u.posts}</dd><dt>Threads:</dt><dd>${u.threads}</dd><dt>Joined:</dt><dd>${mesAno(u.joined)}</dd><dt>Reputation:</dt><dd class="${repCls(u.rep)}">${u.rep}</dd></dl></div>`;
  }
  function mbThread(F, t, captura) {
    const s = F.secoes.find(x => x.id === t.secao);
    const trilha = captura ? `<span>${esc(F.nome)}</span> › <span>${esc(s.cat)}</span> › <span>${esc(s.nome)}</span> › <b>${esc(t.titulo)}</b>`
      : `<a href="#" data-ir="home">${esc(F.nome)}</a> › <span>${esc(s.cat)}</span> › <a href="#" data-secao="${s.id}">${esc(s.nome)}</a> › <b>${esc(t.titulo)}</b>`;
    return `<div class="mb-trilha">${trilha}</div>
      <div class="mb-ttl"><div class="t">${t.prefixo ? `<span class="mb-pfx p-${t.prefixo.toLowerCase()}">${esc(t.prefixo)}</span>` : ""}${esc(t.titulo)}</div><div class="by">by ${nick(F, t.autor, captura)} · ${esc(t.data)}</div></div>
      ${t.posts.map((p, i) => `<div class="mb-post">${mbUser(F, p.autor, captura)}<div class="mb-msg"><div class="mb-data"><span>${esc(p.data)}</span><span>#${i + 1}</span></div>${p.html}
        ${F.usuarios[p.autor].sig ? `<div class="mb-sig">${esc(F.usuarios[p.autor].sig)}</div>` : ""}<div class="mb-acoes"><span>Reply</span><span>Quote</span><span>Like</span><span>Report</span></div></div></div>`).join("")}`;
  }
  async function painelForum(c) {
    const F = await dados("forum");
    const box = h(`<div class="mb"></div>`); c.appendChild(box);
    const ir = (v, arg) => {
      let corpo = "";
      if (v === "home") {
        const cats = [...new Set(F.secoes.map(s => s.cat))];
        corpo = cats.map(cat => `<div class="mb-cat">${esc(cat)}</div><table class="mb-tab"><tr><th>Forum</th><th class="n">Threads</th><th class="n">Posts</th></tr>
          ${F.secoes.filter(s => s.cat === cat).map(s => `<tr><td><a href="#" data-secao="${s.id}" class="mb-f">${esc(s.nome)}</a><div class="mb-desc">${esc(s.desc)}</div></td><td class="n">${s.threads.toLocaleString("en-US")}</td><td class="n">${s.posts.toLocaleString("en-US")}</td></tr>`).join("")}</table>`).join("");
      } else if (v === "secao") {
        const s = F.secoes.find(x => x.id === arg);
        const ts = Object.values(F.threads).filter(t => t.secao === arg);
        corpo = `<div class="mb-trilha"><a href="#" data-ir="home">${esc(F.nome)}</a> › <span>${esc(s.cat)}</span> › <b>${esc(s.nome)}</b></div><div class="mb-cat">${esc(s.nome)}<span class="mb-desc" style="margin-left:10px">${esc(s.desc)}</span></div>
          ${lista(ts)}<div class="mb-desc" style="padding:8px 12px">Showing ${ts.length} of ${s.threads.toLocaleString("en-US")} threads (simulated forum, only part of the content is loaded)</div>`;
      } else if (v === "thread") {
        corpo = mbThread(F, F.threads[arg], false);
      } else if (v === "perfil") {
        const u = F.usuarios[arg];
        corpo = `<div class="mb-trilha"><a href="#" data-ir="home">${esc(F.nome)}</a> › <b>Profile of ${esc(arg)}</b></div>
          <div class="mb-perfil"><div class="mb-pcard">${mbUser(F, arg, false)}<div class="mb-desc" style="margin-top:8px">${u.grupo === "banned" ? "This user has been banned." : ""}</div>
            <div class="mb-desc"><a href="#" data-achar="${esc(arg)}">Find all posts</a></div></div>
          <table class="mb-tab mb-info"><tr><th colspan="2">${esc(arg)}'s Forum Info</th></tr>
            <tr><td>Joined:</td><td>${esc(u.joined)}</td></tr><tr><td>Last Visit:</td><td>${esc(u.last)}</td></tr>
            <tr><td>Total Posts:</td><td>${u.posts}</td></tr><tr><td>Total Threads:</td><td>${u.threads}</td></tr>
            <tr><td>Time Spent Online:</td><td>${esc(u.online)}</td></tr><tr><td>Reputation:</td><td><span class="${repCls(u.rep)}">${u.rep}</span> <a href="#" data-rep="${esc(arg)}" class="mb-desc">[Details]</a></td></tr>
            <tr><th colspan="2">Additional Info</th></tr><tr><td>Contact:</td><td>${esc(u.contato || "PM")}</td></tr>
            <tr><td>PGP Public Key:</td><td>${u.pgp ? `<pre class="copia mb-pgp" title="click to copy">${esc(u.pgp)}</pre>` : '<span class="mb-desc">not set</span>'}</td></tr></table></div>`;
      } else if (v === "rep") {
        const u = F.usuarios[arg], rs = u.reps || [];
        const pos = rs.filter(r => r.v > 0).length, neg = rs.filter(r => r.v < 0).length, neu = rs.filter(r => r.v === 0).length;
        corpo = `<div class="mb-trilha"><a href="#" data-ir="home">${esc(F.nome)}</a> › <a href="#" data-perfil="${esc(arg)}">Profile of ${esc(arg)}</a> › <b>Reputation</b></div>
          <div class="mb-cat">Reputation Report for ${nick(F, arg)}</div>
          <table class="mb-tab mb-info"><tr><td>Total Reputation:</td><td class="${repCls(u.rep)}"><b>${u.rep}</b></td></tr>
            <tr><td>Ratings loaded:</td><td><span class="pos">Positive ${pos}</span> · Neutral ${neu} · <span class="neg">Negative ${neg}</span></td></tr></table>
          ${rs.length ? `<table class="mb-tab"><tr><th>Rated by</th><th>Date</th><th>Comment</th><th class="n">Rating</th></tr>
            ${rs.map(r => `<tr><td>${nick(F, r.de)} <span class="mb-desc">(${F.usuarios[r.de].rep})</span></td><td class="mb-desc">${esc(r.data)}</td>
              <td>${esc(r.txt)}${r.thread && F.threads[r.thread] ? `<div class="mb-desc">for post in <a href="#" data-thread="${r.thread}">${esc(F.threads[r.thread].titulo)}</a></div>` : ""}</td>
              <td class="n ${repCls(r.v)}">${r.v > 0 ? "+" : ""}${r.v}</td></tr>`).join("")}</table>` : '<div class="mb-erro">This user has no reputation ratings loaded.</div>'}
          ${rs.length && rs.reduce((a, r) => a + r.v, 0) !== u.rep ? `<div class="mb-desc" style="padding:8px 12px">Showing the latest ${rs.length} ratings (simulated forum, only part of the content is loaded)</div>` : ""}`;
      } else if (v === "upgrade") {
        corpo = `<div class="mb-trilha"><a href="#" data-ir="home">${esc(F.nome)}</a> › <b>Upgrade</b></div><div class="mb-cat">Upgrade your account</div>
          <table class="mb-tab"><tr><th>Rank</th><th>Price</th><th>Perks</th></tr>
            ${F.upgrade.map(p => `<tr><td><div class="mb-rank r-${p.grupo}">${esc(p.rank)}</div></td><td>${esc(p.preco)}</td><td>${esc(p.vantagens)}</td></tr>`).join("")}</table>
          <div class="mb-desc" style="padding:10px 12px">Pay in BTC or XMR. Rank is applied automatically after 1 confirmation.</div>`;
      } else if (v === "busca") {
        corpo = `<div class="mb-trilha"><a href="#" data-ir="home">${esc(F.nome)}</a> › <b>Search</b></div><div class="mb-cat">Search</div>
          <div class="mb-busca"><label>Search by Keyword<input type="text" id="mk" spellcheck="false"></label>
            <label>Search in<select id="mt"><option value="all">Entire post</option><option value="tit">Titles only</option></select></label>
            <label>Search by Username<input type="text" id="mu" spellcheck="false"></label>
            <label>Search in Forum(s)<select id="mf"><option value="">All forums</option>${F.secoes.map(s => `<option value="${s.id}">${esc(s.cat)} › ${esc(s.nome)}</option>`).join("")}</select></label>
            <div><button class="pri" id="mbusca">Search</button></div></div><div id="mres"></div>`;
      } else if (v === "achar") {
        return busca({ k: "", tipo: "all", u: arg, f: "" }, true);
      }
      box.innerHTML = mbTopo(F, false) + corpo;
      liga();
      if (v === "busca") {
        const vai = () => busca({ k: $("#mk", box).value, tipo: $("#mt", box).value, u: $("#mu", box).value, f: $("#mf", box).value });
        $("#mbusca", box).onclick = vai;
        ["#mk", "#mu"].forEach(id => $(id, box).addEventListener("keydown", e => { if (e.key === "Enter") vai(); }));
      }
      window.scrollTo(0, 0);
    };
    const texto = html => html.replace(/<[^>]+>/g, " ");
    const lista = ts => `<table class="mb-tab"><tr><th>Thread / Author</th><th class="n">Replies</th><th class="n">Views</th><th>Last Post</th></tr>
      ${ts.map(t => `<tr><td>${t.prefixo ? `<span class="mb-pfx p-${t.prefixo.toLowerCase()}">${esc(t.prefixo)}</span>` : ""}<a href="#" data-thread="${t.id}" class="mb-f">${esc(t.titulo)}</a><div class="mb-desc">${nick(F, t.autor)} · ${esc(t.data)}</div></td><td class="n">${t.replies}</td><td class="n">${t.views}</td><td class="mb-desc">by ${nick(F, t.ultimo)}</td></tr>`).join("")}</table>`;
    const busca = (o, direto) => {
      const k = o.k.trim().toLowerCase(), u = o.u.trim().toLowerCase();
      if (direto) { ir("busca"); $("#mu", box).value = o.u; }
      const res = $("#mres", box);
      if (!k && !u) { res.innerHTML = '<div class="mb-erro">Please enter a keyword or a username to search for.</div>'; return; }
      if (k && k.length < 3) { res.innerHTML = '<div class="mb-erro">One or more of your search terms were shorter than the minimum length (3 characters).</div>'; return; }
      const ts = Object.values(F.threads).filter(t => (!o.f || t.secao === o.f)
        && (!k || (o.tipo === "tit" ? t.titulo : t.titulo + " " + t.posts.map(p => texto(p.html)).join(" ")).toLowerCase().includes(k))
        && (!u || t.posts.some(p => p.autor.toLowerCase() === u)));
      res.innerHTML = ts.length ? `<div class="mb-cat" style="margin-top:14px">Search Results · ${ts.length}</div>${lista(ts)}${u ? '<div class="mb-desc" style="padding:8px 12px">Threads with posts by this user (simulated forum, only part of the content is loaded)</div>' : ""}`
        : '<div class="mb-erro">Sorry, but no results were returned using the query information you provided. Please redefine your search terms and try again.</div>';
      liga();
    };
    const liga = () => {
      $$("[data-ir]", box).forEach(a => a.onclick = e => { e.preventDefault(); ir(a.dataset.ir); });
      $$("[data-secao]", box).forEach(a => a.onclick = e => { e.preventDefault(); ir("secao", a.dataset.secao); });
      $$("[data-thread]", box).forEach(a => a.onclick = e => { e.preventDefault(); ir("thread", a.dataset.thread); });
      $$("[data-perfil]", box).forEach(a => a.onclick = e => { e.preventDefault(); ir("perfil", a.dataset.perfil); });
      $$("[data-achar]", box).forEach(a => a.onclick = e => { e.preventDefault(); ir("achar", a.dataset.achar); });
      $$("[data-rep]", box).forEach(a => a.onclick = e => { e.preventDefault(); ir("rep", a.dataset.rep); });
    };
    ir("thread", F.foco);
  }

  // ------------------------------------------------------------ verificador PGP (OpenPGP.js, roda no navegador)
  function carregaScript(src) { return new Promise((ok, falha) => { if (window.openpgp) return ok(); const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = falha; document.head.appendChild(s); }); }
  function dataGpg(d) {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "America/Sao_Paulo", weekday: "short", month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).formatToParts(d).map(x => [x.type, x.value]));
    return `${p.weekday} ${p.month} ${String(p.day).padStart(2, " ")} ${p.hour}:${p.minute}:${p.second} ${p.year} -03`;
  }
  const fpBonito = f => f.toUpperCase().match(/.{4}/g).join(" ").replace(/^((?:\S{4} ){5})/, "$1 ");
  async function painelPGP(c) {
    const w = h(`<div class="pgp"><div class="pgp-grid">
      <div><label class="pgp-rot">Public key <input type="file" id="fk" accept=".asc,.txt,.gpg"></label><textarea id="pk" spellcheck="false" placeholder="-----BEGIN PGP PUBLIC KEY BLOCK-----"></textarea></div>
      <div><label class="pgp-rot">Signed message <input type="file" id="fm" accept=".asc,.txt"></label><textarea id="sm" spellcheck="false" placeholder="-----BEGIN PGP SIGNED MESSAGE-----"></textarea></div></div>
      <div class="fbar" style="margin-top:10px"><button class="pri" id="ver">Verify</button><button class="sec" id="lim">Clear</button><span class="cont">OpenPGP.js ${"v5"} · nothing leaves your browser</span></div>
      <div class="pgp-out"><div class="pgp-rot">Output</div><pre id="out" class="arq">waiting for input…</pre></div>
      <div class="pgp-out" id="kd" hidden><div class="pgp-rot">Key details</div><div class="detalhe" id="kdc" style="margin:0"></div></div></div>`);
    c.appendChild(w);
    const out = $("#out", w);
    const ler = (inp, ta) => inp.onchange = () => { const f = inp.files[0]; if (!f) return; f.text().then(t => ta.value = t); };
    ler($("#fk", w), $("#pk", w)); ler($("#fm", w), $("#sm", w));
    $("#lim", w).onclick = () => { $("#pk", w).value = ""; $("#sm", w).value = ""; out.textContent = "waiting for input…"; $("#kd", w).hidden = true; };
    try { await carregaScript("vendor/openpgp.min.js"); } catch { out.textContent = "could not load OpenPGP.js"; return; }
    $("#ver", w).onclick = async () => {
      const L = [];
      $("#kd", w).hidden = true;
      let key, msg;
      try { key = await openpgp.readKey({ armoredKey: $("#pk", w).value.trim() }); }
      catch { out.textContent = "gpg: no valid OpenPGP data found in Public key.\ngpg: Total number processed: 0"; return; }
      const fp = key.getFingerprint();
      const alg = key.getAlgorithmInfo();
      const uids = key.getUserIDs();
      $("#kdc", w).innerHTML = `<div><span class="k">user ID</span>${uids.map(esc).join("<br>")}</div><div><span class="k">fingerprint</span><span class="copia">${fpBonito(fp)}</span></div>
        <div><span class="k">key ID</span>${fp.slice(-16).toUpperCase()}</div><div><span class="k">algorithm</span>${esc(alg.algorithm)}${alg.curve ? " (" + esc(alg.curve) + ")" : ""}</div>
        <div><span class="k">created</span>${dataGpg(key.getCreationTime())}</div><div><span class="k">expires</span>never</div>`;
      $("#kd", w).hidden = false;
      L.push(`gpg: key ${fp.slice(-16).toUpperCase()}: public key "${uids[0]}" imported`);
      try { msg = await openpgp.readCleartextMessage({ cleartextMessage: $("#sm", w).value.trim() }); }
      catch { L.push("gpg: no signed data", "gpg: can't hash datafile: No data"); out.textContent = L.join("\n"); return; }
      const v = await openpgp.verify({ message: msg, verificationKeys: key });
      const sg = v.signatures[0];
      let criado = null, emissor = sg.keyID.toHex().toUpperCase();
      try { const pk = (await sg.signature).packets[0]; criado = pk.created; if (pk.issuerFingerprint) emissor = [...pk.issuerFingerprint].map(b => b.toString(16).padStart(2, "0")).join("").toUpperCase(); } catch { }
      if (criado) L.push(`gpg: Signature made ${dataGpg(criado)}`);
      L.push(`gpg:                using ${alg.algorithm === "eddsa" || alg.algorithm === "eddsaLegacy" ? "EDDSA" : alg.algorithm.toUpperCase()} key ${emissor}`);
      if (!key.getKeys(sg.keyID).length) { L.push("gpg: Can't check signature: No public key"); out.textContent = L.join("\n"); out.className = "arq pgp-bad"; return; }
      try {
        await sg.verified;
        L.push(`gpg: Good signature from "${uids[0]}" [unknown]`, "gpg: WARNING: This key is not certified with a trusted signature!", "gpg:          There is no indication that the signature belongs to the owner.", `Primary key fingerprint: ${fpBonito(fp)}`);
        out.className = "arq pgp-good";
      } catch {
        L.push(`gpg: BAD signature from "${uids[0]}" [unknown]`); out.className = "arq pgp-bad";
      }
      out.textContent = L.join("\n");
    };
  }

  // ------------------------------------------------------------ início
  (async function () {
    PERG = await dados("perguntas");
    desenhaTopo();
    if (pagina === "central") { if (!Object.keys(E.q).length) sel = "inicio"; desenhaCentral(); setInterval(desenhaTopo, 5000); }
    else desenhaPainel();
  })();
})();
