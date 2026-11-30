"use strict";
/* IA Expert Guide (ia/*.html): aulas passo a passo, diagrama animado, "chute antes de ver", progresso, prática,
   filtro de casos e a busca de aulas (Ctrl/⌘+K).
   Tudo é melhoria progressiva: sem JS, a aula aparece inteira e as respostas ficam em <details>.
   Progresso e prática ficam só no localStorage deste navegador; nada é enviado a servidor. Sem dependências. */
(function () {
  var CAT = window.IA_CATALOGO || { aulas: [], trilhas: [], paginas: [], pratica: [] };
  var SLUGS = {}; CAT.aulas.forEach(function (a) { SLUGS[a.s] = a; });
  var K_AULAS = "ia-aulas-v1", K_PRAT = "ia-pratica-v1";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduz = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- armazenamento: entrada não confiável, sempre validada ---------- */
  function ler(k) { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } }
  function gravar(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* modo privado: segue sem lembrar */ } }
  function feitas() {
    var v = ler(K_AULAS), out = {};
    if (Array.isArray(v)) v.forEach(function (s) { if (typeof s === "string" && SLUGS[s]) out[s] = true; });
    return out;
  }
  function marcar(slug, sim) {
    var f = feitas(); if (sim) f[slug] = true; else delete f[slug];
    gravar(K_AULAS, Object.keys(f)); pintar();
  }
  function prat() {
    var v = ler(K_PRAT) || {}, ok = {}, dias = [];
    if (Array.isArray(v.ok)) v.ok.forEach(function (id) { if (CAT.pratica.indexOf(id) >= 0) ok[id] = true; });
    if (Array.isArray(v.dias)) dias = v.dias.filter(function (d) { return /^\d{4}-\d{2}-\d{2}$/.test(d); }).slice(-400);
    return { ok: ok, dias: dias };
  }
  function hoje(off) { var d = new Date(); d.setDate(d.getDate() - (off || 0)); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }

  /* ---------- progresso: contadores, checks, "continuar" ---------- */
  function pintar() {
    var f = feitas(), n = Object.keys(f).length, total = CAT.aulas.length;
    $$("a[data-aula]").forEach(function (a) { a.classList.toggle("feita", !!f[a.getAttribute("data-aula")]); });
    $$("[data-contador]").forEach(function (el) {
      el.textContent = n + " de " + total + " aulas feitas · fica só neste navegador";
      el.classList.add("ia-on");
    });
    CAT.trilhas.forEach(function (t) {
      var k = t.aulas.filter(function (s) { return f[s]; }).length;
      $$('[data-prog="' + t.id + '"]').forEach(function (el) { el.textContent = k + " de " + t.aulas.length + " feitas"; el.classList.toggle("completa", k === t.aulas.length); });
    });
    var cta = $("#ia-cta");
    if (cta && n) {
      var prox = CAT.aulas.filter(function (a) { return !f[a.s]; })[0];
      if (prox) { cta.href = prox.s + ".html"; cta.textContent = "Continuar: " + prox.t; }
      else { cta.href = "praticar.html"; cta.textContent = "Curso concluído: praticar"; }
    }
    var b = $(".ia-feita");
    if (b) { var s = b.getAttribute("data-feita"); b.hidden = false; b.textContent = f[s] ? "Aula feita ✓ (desmarcar)" : "Marcar aula como feita"; b.classList.toggle("sec", !!f[s]); }
  }

  /* ---------- filtro de aulas (trilha.html e barra lateral) ---------- */
  function norm(s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  function filtro() {
    var inp = $("#ia-filtro"); if (!inp) return;
    inp.hidden = false;
    inp.addEventListener("input", function () {
      var q = norm(inp.value.trim());
      $$(".ia-lista li, .ia-side-l li").forEach(function (li) { li.hidden = q && norm(li.textContent).indexOf(q) < 0; });
      $$(".ia-trilha").forEach(function (sec) { sec.hidden = q && !$$("li", sec).some(function (li) { return !li.hidden; }); });
      $$(".ia-side-t").forEach(function (d) { if (q) d.open = $$("li", d).some(function (li) { return !li.hidden; }); });
    });
  }

  /* ---------- diagrama animado ---------- */
  var diag = null;
  function montarDiagrama() {
    var fig = $(".ia-diag"); if (!fig) return;
    var quadros = $$(".ia-diag-txt li", fig), leg = $(".ia-diag-leg", fig), nos = $$(".ia-no", fig);
    var i = 0, timer = null, emTexto = false;
    fig.classList.add("js");
    var bar = document.createElement("div"); bar.className = "ia-diag-ctl";
    var bPlay = document.createElement("button"); bPlay.type = "button"; bPlay.className = "sec";
    var bTxt = document.createElement("button"); bTxt.type = "button"; bTxt.className = "sec"; bTxt.textContent = "Ver em texto"; bTxt.setAttribute("aria-pressed", "false");
    var cont = document.createElement("span"); cont.className = "mono mut";
    bar.appendChild(bPlay); bar.appendChild(bTxt); bar.appendChild(cont);
    fig.insertBefore(bar, $(".ia-diag-fluxo", fig));
    function mostra(k) {
      i = (k + quadros.length) % quadros.length;
      var ativos = (quadros[i].getAttribute("data-ativos") || "").split(" ");
      nos.forEach(function (n) { n.classList.toggle("on", ativos.indexOf(n.getAttribute("data-no")) >= 0); });
      quadros.forEach(function (q, j) { q.classList.toggle("on", j === i); });
      leg.textContent = quadros[i].textContent;
      cont.textContent = (i + 1) + "/" + quadros.length;
    }
    function rotulo() { bPlay.textContent = timer ? "❚❚ Pausar" : "▶ Animar"; bPlay.setAttribute("aria-label", timer ? "Pausar a animação" : "Animar o diagrama"); }
    function play() { if (timer) return; timer = setInterval(function () { mostra(i + 1); }, 2600); rotulo(); }
    function pausa() { clearInterval(timer); timer = null; rotulo(); }
    bPlay.addEventListener("click", function () { if (timer) pausa(); else play(); });
    bTxt.addEventListener("click", function () { emTexto = !emTexto; fig.classList.toggle("texto", emTexto); bTxt.setAttribute("aria-pressed", String(emTexto)); bTxt.textContent = emTexto ? "Ver animado" : "Ver em texto"; if (emTexto) pausa(); });
    mostra(0); rotulo(); if (!reduz) play();
    diag = { ir: function (k) { pausa(); mostra(k); }, repetir: function () { mostra(0); pausa(); if (!reduz) play(); }, alternar: function () { if (timer) pausa(); else play(); } };
  }

  /* ---------- "chute antes de ver" (aulas) e exercícios de escolha/bug (prática) ---------- */
  function escolha(box, aoAcertar) {
    var certa = +box.getAttribute("data-certa"), fb = $(".ia-chute-fb, .ia-ex-fb", box), det = $("details", box);
    $$("ol > li > button[data-i]", box).forEach(function (b) {
      b.addEventListener("click", function () {
        if (box.classList.contains("resolvido")) return;
        var i = +b.getAttribute("data-i"), ok = i === certa;
        box.classList.add("resolvido");
        b.classList.add(ok ? "certa" : "errada");
        $$("ol > li > button[data-i]", box).forEach(function (x) { x.disabled = true; if (+x.getAttribute("data-i") === certa) x.classList.add("certa"); });
        if (fb) fb.textContent = ok ? "Acertou." : "Não foi dessa vez. A certa está marcada.";
        if (det) det.open = true;
        if (aoAcertar) aoAcertar(ok);
      });
    });
  }

  /* ---------- aula passo a passo ---------- */
  function aula() {
    var art = $(".ia-art"), wrap = $(".ia-passos"); if (!art || !wrap) return;
    var passos = $$(".ia-passo", wrap), n = passos.length, atual = 0, inteira = false;
    $$(".ia-chute", art).forEach(function (c) { escolha(c); });
    var bFeita = $(".ia-feita");
    if (bFeita) bFeita.addEventListener("click", function () { var s = bFeita.getAttribute("data-feita"); marcar(s, !feitas()[s]); });

    var ctl = document.createElement("div"); ctl.className = "ia-ctl";
    ctl.innerHTML = '<button type="button" class="sec" data-a="ant">← Voltar</button><span class="ia-ctl-n mono" aria-live="polite"></span><button type="button" data-a="prox">Próximo →</button>' +
      '<div class="ia-ctl-b"><button type="button" class="sec ia-ctl-int" aria-pressed="false">A aula inteira em texto</button><span class="mut small">← → passos · R repete o diagrama · espaço pausa</span></div>';
    var barra = document.createElement("div"); barra.className = "ia-barra"; barra.innerHTML = "<span></span>";
    wrap.parentNode.insertBefore(barra, wrap);
    wrap.parentNode.insertBefore(ctl, wrap.nextSibling);
    var bAnt = $('[data-a="ant"]', ctl), bProx = $('[data-a="prox"]', ctl), lbl = $(".ia-ctl-n", ctl), bInt = $(".ia-ctl-int", ctl);
    art.classList.add("js-passos");

    function mostra(k, rolar) {
      atual = Math.max(0, Math.min(n - 1, k));
      passos.forEach(function (p, j) { p.hidden = !inteira && j !== atual; });
      lbl.textContent = "Passo " + (atual + 1) + " de " + n;
      $("span", barra).style.width = ((atual + 1) / n * 100) + "%";
      bAnt.disabled = atual === 0;
      bProx.textContent = atual === n - 1 ? "Concluir aula ✓" : "Próximo →";
      var q = passos[atual].getAttribute("data-quadro");
      if (diag && q !== null && !inteira) diag.ir(+q);
      if (history.replaceState) history.replaceState(null, "", "#passo-" + (atual + 1));
      if (rolar) { var topo = barra.getBoundingClientRect().top + window.pageYOffset - 80; window.scrollTo({ top: topo, behavior: reduz ? "auto" : "smooth" }); }
    }
    function proximo() {
      if (atual < n - 1) return mostra(atual + 1, true);
      marcar(art.getAttribute("data-aula"), true);
      var lab = $("#lab"); if (lab) lab.scrollIntoView({ behavior: reduz ? "auto" : "smooth" });
    }
    bAnt.addEventListener("click", function () { mostra(atual - 1, true); });
    bProx.addEventListener("click", proximo);
    bInt.addEventListener("click", function () {
      inteira = !inteira; art.classList.toggle("inteira", inteira); bInt.setAttribute("aria-pressed", String(inteira));
      bInt.textContent = inteira ? "Voltar ao passo a passo" : "A aula inteira em texto";
      mostra(atual, false);
    });
    document.addEventListener("keydown", function (e) {
      var t = e.target, tag = t && t.tagName;
      if (e.altKey || e.ctrlKey || e.metaKey || /^(INPUT|TEXTAREA|SELECT)$/.test(tag) || (t && t.isContentEditable) || $("dialog[open]")) return;
      if (e.key === "ArrowRight" && !inteira) { e.preventDefault(); proximo(); }
      else if (e.key === "ArrowLeft" && !inteira) { e.preventDefault(); mostra(atual - 1, true); }
      else if ((e.key === "r" || e.key === "R") && diag) { diag.repetir(); }
      else if (e.key === " " && diag && !/^(BUTTON|A|SUMMARY)$/.test(tag)) { e.preventDefault(); diag.alternar(); }
    });
    var m = /^#passo-(\d+)$/.exec(location.hash);
    mostra(m ? +m[1] - 1 : 0, false);
    // link para uma âncora dentro de um passo escondido (ex.: #chute-3): abre o passo certo
    if (location.hash && !m) { var alvo = $(location.hash.replace(/[^#\w-]/g, "")); var p = alvo && alvo.closest && alvo.closest(".ia-passo"); if (p) mostra(passos.indexOf(p), true); }
  }

  /* ---------- prática ---------- */
  function pratica() {
    var cont = $("[data-pratica-prog]"); if (!cont) return;
    function registrar(id, ok) {
      var p = prat(); if (ok) p.ok[id] = true;
      if (p.dias.indexOf(hoje()) < 0) p.dias.push(hoje());
      gravar(K_PRAT, { ok: Object.keys(p.ok), dias: p.dias }); placar();
    }
    function placar() {
      var p = prat(), seq = 0;
      while (p.dias.indexOf(hoje(seq)) >= 0) seq++;
      if (!seq && p.dias.indexOf(hoje(1)) >= 0) { seq = 1; while (p.dias.indexOf(hoje(seq + 1)) >= 0) seq++; } // ainda não praticou hoje: vale a sequência até ontem
      cont.textContent = Object.keys(p.ok).length + " de " + CAT.pratica.length + " exercícios certos · sequência de " + seq + (seq === 1 ? " dia" : " dias") + " · fica só neste navegador";
      $$(".ia-ex").forEach(function (ex) { ex.classList.toggle("ja-certo", !!p.ok[ex.id.replace(/^ex-/, "")]); });
    }
    $$(".ia-ex").forEach(function (ex) {
      var id = ex.id.replace(/^ex-/, ""), tipo = ex.getAttribute("data-tipo");
      if (tipo !== "ordem") return escolha(ex, function (ok) { registrar(id, ok); });
      var ol = $(".ia-ex-ordem", ex), fb = $(".ia-ex-fb", ex);
      $$("li", ol).forEach(function (li) {
        var up = document.createElement("button"), dn = document.createElement("button");
        up.type = dn.type = "button"; up.className = dn.className = "sec ia-mv";
        up.textContent = "↑"; dn.textContent = "↓"; up.setAttribute("aria-label", "Subir"); dn.setAttribute("aria-label", "Descer");
        up.addEventListener("click", function () { if (li.previousElementSibling) { ol.insertBefore(li, li.previousElementSibling); up.focus(); } });
        dn.addEventListener("click", function () { if (li.nextElementSibling) { ol.insertBefore(li.nextElementSibling, li); dn.focus(); } });
        li.insertBefore(dn, li.firstChild); li.insertBefore(up, li.firstChild);
      });
      var conf = document.createElement("button"); conf.type = "button"; conf.textContent = "Conferir a ordem";
      ol.parentNode.insertBefore(conf, fb);
      conf.addEventListener("click", function () {
        var ok = $$("li", ol).every(function (li, j) { return +li.getAttribute("data-i") === j; });
        fb.textContent = ok ? "Acertou a ordem." : "Ainda não. Troque de lugar e confira de novo, ou abra a resposta.";
        ex.classList.toggle("errou", !ok);
        if (ok) { ex.classList.add("resolvido"); conf.disabled = true; $$(".ia-mv", ol).forEach(function (b) { b.disabled = true; }); $("details", ex).open = true; }
        registrar(id, ok);
      });
    });
    // exercício do dia: o mesmo para todo mundo no mesmo dia, muda à meia-noite
    var box = $("#exercicio-do-dia");
    if (box && CAT.pratica.length) {
      var d = new Date(), idx = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5) % CAT.pratica.length;
      var ex = $("#ex-" + CAT.pratica[idx]);
      if (ex) {
        ex.classList.add("do-dia");
        var a = document.createElement("a"); a.href = "#" + ex.id; a.textContent = $("h3", ex).textContent;
        $(".ia-dia-t", box).appendChild(a); box.hidden = false;
      }
    }
    placar();
  }

  /* ---------- casos: filtro por tipo ---------- */
  function casos() {
    var g = $(".ia-casos-f"); if (!g) return;
    g.hidden = false;
    $$("button", g).forEach(function (b) {
      b.addEventListener("click", function () {
        var f = b.getAttribute("data-f");
        $$("button", g).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        $$(".ia-caso").forEach(function (c) { c.hidden = f && c.getAttribute("data-tipo") !== f; });
      });
    });
  }

  /* ---------- busca de aulas: Ctrl/⌘+K ---------- */
  function paleta() {
    var header = $("header.site"); if (!header || !CAT.aulas.length || typeof HTMLDialogElement === "undefined") return;
    var mac = /Mac|iP(hone|ad)/.test(navigator.platform || "");
    var abre = document.createElement("button"); abre.type = "button"; abre.className = "sec ia-k-btn";
    abre.innerHTML = 'Buscar aula <kbd>' + (mac ? "⌘" : "Ctrl") + ' K</kbd>';
    header.appendChild(abre);
    var dlg = document.createElement("dialog"); dlg.className = "ia-k"; dlg.setAttribute("aria-label", "Buscar aula");
    dlg.innerHTML = '<input type="text" class="ia-k-in" placeholder="Buscar aula ou página" autocomplete="off" aria-label="Buscar aula ou página" role="combobox" aria-expanded="true" aria-controls="ia-k-l">' +
      '<ul class="ia-k-l" id="ia-k-l" role="listbox"></ul><p class="ia-k-dica mut small">↑ ↓ escolhem · Enter abre · Esc fecha</p>';
    document.body.appendChild(dlg);
    var inp = $(".ia-k-in", dlg), ul = $(".ia-k-l", dlg), sel = 0, itens = [];
    var TR = {}; CAT.trilhas.forEach(function (t) { TR[t.id] = t; });
    var base = CAT.aulas.map(function (a) { return { h: a.s + ".html", t: a.t, d: "Trilha " + TR[a.tr].n + " · " + a.m + " min", z: norm(a.t + " " + a.r + " " + TR[a.tr].t) }; })
      .concat(CAT.paginas.map(function (p) { return { h: p[0], t: p[1], d: "Página", z: norm(p[1]) }; }));
    function render() {
      var q = norm(inp.value.trim()), f = feitas();
      itens = base.filter(function (x) { return !q || q.split(/\s+/).every(function (w) { return x.z.indexOf(w) >= 0; }); }).slice(0, 12);
      sel = Math.min(sel, Math.max(0, itens.length - 1));
      ul.textContent = "";
      itens.forEach(function (x, i) {
        var li = document.createElement("li"), a = document.createElement("a");
        li.setAttribute("role", "option"); li.setAttribute("aria-selected", String(i === sel)); li.id = "ia-k-" + i;
        a.href = x.h; a.tabIndex = -1;
        var b = document.createElement("b"); b.textContent = (f[x.h.replace(/\.html$/, "")] ? "✓ " : "") + x.t;
        var s = document.createElement("span"); s.textContent = x.d;
        a.appendChild(b); a.appendChild(s); li.appendChild(a); ul.appendChild(li);
      });
      if (!itens.length) { var v = document.createElement("li"); v.className = "mut"; v.textContent = "Nada encontrado."; ul.appendChild(v); }
      inp.setAttribute("aria-activedescendant", itens.length ? "ia-k-" + sel : "");
      var at = $("#ia-k-" + sel, ul); if (at && at.scrollIntoView) at.scrollIntoView({ block: "nearest" });
    }
    function abrir() { if (dlg.open) return; inp.value = ""; sel = 0; render(); dlg.showModal(); inp.focus(); }
    abre.addEventListener("click", abrir);
    inp.addEventListener("input", function () { sel = 0; render(); });
    inp.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); sel = Math.min(itens.length - 1, sel + 1); render(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); sel = Math.max(0, sel - 1); render(); }
      else if (e.key === "Enter" && itens[sel]) { e.preventDefault(); location.href = itens[sel].h; }
    });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K")) { e.preventDefault(); abrir(); }
    });
  }

  function iniciar() { montarDiagrama(); aula(); filtro(); pratica(); casos(); paleta(); pintar(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();
