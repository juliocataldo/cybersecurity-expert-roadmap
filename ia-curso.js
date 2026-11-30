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

  /* ---------- palco do diagrama ----------
     Os nós vêm prontos do HTML, numa grade. Aqui: setas (SVG), mensagens andando pelas setas, peças que entram aos
     poucos (um nó aparece no primeiro quadro em que participa) e os controles. O quadro segue o passo da aula. */
  var diag = null, SVGNS = "http://www.w3.org/2000/svg";
  function jsonAttr(el, nome) { try { var v = JSON.parse(el.getAttribute(nome) || "[]"); return Array.isArray(v) ? v : []; } catch (e) { return []; } }
  function svgEl(tag, attrs) { var e = document.createElementNS(SVGNS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); return e; }
  function montarDiagrama() {
    var fig = $(".ia-diag"), stage = fig && $(".ia-stage", fig); if (!stage) return;
    var quadros = $$(".ia-diag-txt li", fig), leg = $(".ia-diag-leg", fig), nos = {}, ordem = [];
    $$(".ia-n", stage).forEach(function (n) { nos[n.getAttribute("data-no")] = n; ordem.push(n.getAttribute("data-no")); });
    var lig = jsonAttr(stage, "data-lig").filter(function (l) { return nos[l[0]] && nos[l[1]]; });
    var Q = quadros.map(function (q) {
      return {
        ativos: (q.getAttribute("data-ativos") || "").split(" ").filter(function (x) { return nos[x]; }),
        msgs: jsonAttr(q, "data-msgs").filter(function (m) { return nos[m[0]] && nos[m[1]] && typeof m[2] === "string"; })
      };
    });
    // quadro em que cada nó entra: o primeiro em que aparece ativo ou numa mensagem
    var entra = {};
    ordem.forEach(function (id) { entra[id] = 0; });
    var visto = {};
    Q.forEach(function (q, k) {
      q.ativos.concat(q.msgs.map(function (m) { return m[0]; }), q.msgs.map(function (m) { return m[1]; })).forEach(function (id) { if (!visto[id]) { visto[id] = true; entra[id] = k; } });
    });

    var i = 0, pausado = reduz, tour = null, emTexto = false, raf = 0, t0 = 0, anim = [];
    fig.classList.add("js");
    // camadas: setas atrás dos nós, mensagens na frente
    var svg = svgEl("svg", { "class": "ia-svg", "aria-hidden": "true" });
    var defs = svgEl("defs", {});
    ["", "-on"].forEach(function (s) {
      var mk = svgEl("marker", { id: "ia-pt" + s, viewBox: "0 0 10 10", refX: "9", refY: "5", markerWidth: "7", markerHeight: "7", orient: "auto-start-reverse", "class": "ia-pt" + s });
      mk.appendChild(svgEl("path", { d: "M0 0L10 5L0 10z" })); defs.appendChild(mk);
    });
    svg.appendChild(defs);
    var gLig = svgEl("g", {}), gDot = svgEl("g", {});
    svg.appendChild(gLig); svg.appendChild(gDot);
    stage.insertBefore(svg, stage.firstChild);
    var camada = document.createElement("div"); camada.className = "ia-msgs"; stage.appendChild(camada);
    var chips = document.createElement("ul"); chips.className = "ia-chips"; chips.setAttribute("aria-hidden", "true");
    stage.appendChild(chips);

    // controles
    var bar = document.createElement("div"); bar.className = "ia-diag-ctl";
    function botao(txt, rot) { var b = document.createElement("button"); b.type = "button"; b.className = "sec"; b.textContent = txt; if (rot) { b.setAttribute("aria-label", rot); b.title = rot; } bar.appendChild(b); return b; }
    var bTour = botao("▶ Percorrer"), bTxt = botao("Ver em texto"), bRep = botao("↻", "Repetir a animação (R)"), bPausa = botao("", "");
    var bLink = $(".ia-passos") && navigator.clipboard ? botao("Copiar link", "Copiar o link deste passo") : null;
    var cont = document.createElement("span"); cont.className = "mono mut ia-diag-n"; bar.appendChild(cont);
    bTxt.setAttribute("aria-pressed", "false");
    fig.appendChild(bar);

    function centro(el, base) { var r = el.getBoundingClientRect(); return { x: r.left - base.left + r.width / 2, y: r.top - base.top + r.height / 2, w: r.width / 2 + 5, h: r.height / 2 + 5 }; }
    // ponto onde a reta que sai do centro do nó na direção (dx, dy) cruza a borda dele
    function borda(c, dx, dy) { var t = Math.min(dx ? c.w / Math.abs(dx) : 1e9, dy ? c.h / Math.abs(dy) : 1e9); return { x: c.x + dx * t, y: c.y + dy * t }; }
    function cruza(a, b, c) { // o segmento a-b passa por dentro do retângulo c?
      for (var s = 0.15; s <= 0.85; s += 0.05) { var x = a.x + (b.x - a.x) * s, y = a.y + (b.y - a.y) * s; if (Math.abs(x - c.x) < c.w && Math.abs(y - c.y) < c.h) return true; }
      return false;
    }
    function caminho(de, para, base, vis) {
      var a = centro(nos[de], base), b = centro(nos[para], base), meio = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      var bloqueia = ordem.some(function (id) { return id !== de && id !== para && vis[id] && cruza(a, b, centro(nos[id], base)); });
      if (!bloqueia) { var p1 = borda(a, b.x - a.x, b.y - a.y), p2 = borda(b, a.x - b.x, a.y - b.y); return "M" + p1.x + " " + p1.y + "L" + p2.x + " " + p2.y; }
      // curva por fora: o ponto de controle vai para o lado oposto ao centro do palco
      var dx = b.x - a.x, dy = b.y - a.y, len = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / len, ny = dx / len;
      var meioPalco = { x: base.width / 2, y: base.height / 2 };
      if ((meio.x - meioPalco.x) * nx + (meio.y - meioPalco.y) * ny < 0) { nx = -nx; ny = -ny; }
      var k = Math.max(60, len * 0.35), c = { x: meio.x + nx * k, y: meio.y + ny * k };
      var q1 = borda(a, c.x - a.x, c.y - a.y), q2 = borda(b, c.x - b.x, c.y - b.y);
      return "M" + q1.x + " " + q1.y + "Q" + c.x + " " + c.y + " " + q2.x + " " + q2.y;
    }
    function desenha() {
      var base = stage.getBoundingClientRect(); if (!base.width) return;
      var q = Q[i], vis = {};
      ordem.forEach(function (id) { vis[id] = entra[id] <= i; });
      gLig.textContent = ""; gDot.textContent = ""; camada.textContent = ""; anim = [];
      svg.setAttribute("viewBox", "0 0 " + base.width + " " + base.height);
      var chave = function (x, y) { return [x, y].sort().join("|"); }, emMsg = {};
      q.msgs.forEach(function (m) { emMsg[chave(m[0], m[1])] = m; });
      lig.forEach(function (l) {
        if (!vis[l[0]] || !vis[l[1]]) return;
        var m = emMsg[chave(l[0], l[1])], on = !!m;
        var p = svgEl("path", { d: caminho(l[0], l[1], base, vis), "class": "ia-lig" + (on ? " on" : ""), "marker-end": "url(#ia-pt" + (on ? "-on" : "") + ")" });
        gLig.appendChild(p);
        if (!m) return;
        var tam = p.getTotalLength(), meio = p.getPointAtLength(tam / 2), ida = m[0] === l[0];
        var pill = document.createElement("span"); pill.className = "ia-msg"; pill.textContent = m[2];
        pill.style.left = meio.x + "px"; pill.style.top = meio.y + "px"; var r0 = p.getPointAtLength(0), r1 = p.getPointAtLength(tam), deitada = Math.abs(r1.x - r0.x) > Math.abs(r1.y - r0.y);
        pill.style.maxWidth = (deitada ? Math.max(88, Math.min(170, tam - 6)) : 170) + "px"; // na horizontal, cabe no vão entre os nós
        camada.appendChild(pill);
        var meia = pill.offsetWidth / 2 + 4; // não deixa o rótulo sair do palco
        if (meia * 2 < base.width) pill.style.left = Math.min(base.width - meia, Math.max(meia, meio.x)) + "px";
        var dot = svgEl("circle", { r: "4.5", "class": "ia-dot" }); gDot.appendChild(dot);
        anim.push({ p: p, tam: tam, ida: ida, dot: dot });
      });
      if (!anim.length || pausado) parado(); else if (!raf) { t0 = 0; raf = requestAnimationFrame(passo); }
    }
    function poe(a, s) { var pt = a.p.getPointAtLength(a.tam * (a.ida ? s : 1 - s)); a.dot.setAttribute("cx", pt.x); a.dot.setAttribute("cy", pt.y); }
    function parado() { cancelAnimationFrame(raf); raf = 0; anim.forEach(function (a) { poe(a, 0.62); }); }
    function passo(t) {
      if (!t0) t0 = t;
      var s = ((t - t0) % 1700) / 1700;
      anim.forEach(function (a) { poe(a, s); });
      raf = anim.length && !pausado ? requestAnimationFrame(passo) : 0;
    }
    function mostra(k) {
      i = (k + Q.length) % Q.length;
      var q = Q[i];
      ordem.forEach(function (id) {
        var n = nos[id];
        n.classList.toggle("fora", entra[id] > i);
        n.classList.toggle("on", q.ativos.indexOf(id) >= 0 || q.msgs.some(function (m) { return m[0] === id || m[1] === id; }));
        n.classList.remove("novo"); if (entra[id] === i && i > 0 && !reduz) { void n.offsetWidth; n.classList.add("novo"); }
      });
      chips.textContent = "";
      ordem.filter(function (id) { return entra[id] === i; }).forEach(function (id) {
        var li = document.createElement("li"); li.textContent = "+ " + $("b", nos[id]).textContent; chips.appendChild(li);
      });
      quadros.forEach(function (x, j) { x.classList.toggle("on", j === i); });
      leg.textContent = quadros[i].textContent;
      cont.textContent = "quadro " + (i + 1) + "/" + Q.length;
      desenha();
    }
    function rotulos() {
      bPausa.textContent = pausado ? "▶" : "❚❚";
      bPausa.setAttribute("aria-label", pausado ? "Continuar a animação (espaço)" : "Pausar a animação (espaço)"); bPausa.title = bPausa.getAttribute("aria-label");
      bTour.textContent = tour ? "■ Parar" : "▶ Percorrer"; bTour.setAttribute("aria-pressed", String(!!tour));
    }
    function paraTour() { clearInterval(tour); tour = null; rotulos(); }
    function alternar() { pausado = !pausado; if (pausado) { paraTour(); parado(); } else desenha(); rotulos(); }
    bPausa.addEventListener("click", alternar);
    bTour.addEventListener("click", function () {
      if (tour) return paraTour();
      if (pausado) { pausado = false; }
      mostra(i + 1); tour = setInterval(function () { mostra(i + 1); }, 3200); rotulos();
    });
    bRep.addEventListener("click", function () { diag.repetir(); });
    bTxt.addEventListener("click", function () {
      emTexto = !emTexto; fig.classList.toggle("texto", emTexto); bTxt.setAttribute("aria-pressed", String(emTexto));
      bTxt.textContent = emTexto ? "Ver animado" : "Ver em texto"; if (emTexto) paraTour(); else desenha();
    });
    if (bLink) bLink.addEventListener("click", function () {
      navigator.clipboard.writeText(location.href).then(function () { bLink.textContent = "Link copiado"; setTimeout(function () { bLink.textContent = "Copiar link"; }, 1800); }, function () { /* sem permissão: nada a fazer */ });
    });
    if (window.ResizeObserver) new ResizeObserver(function () { desenha(); }).observe(stage); else window.addEventListener("resize", desenha);
    mostra(0); rotulos();
    diag = {
      ir: function (k) { paraTour(); mostra(k); },
      repetir: function () { var k = i; ordem.forEach(function (id) { nos[id].classList.remove("novo"); }); mostra(k); t0 = 0; if (pausado) { pausado = false; desenha(); rotulos(); } },
      alternar: alternar
    };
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
      '<div class="ia-ctl-b"><button type="button" class="sec ia-ctl-int" aria-pressed="false">A aula inteira em texto</button><span class="mut small">← → passos · R repete a animação · espaço pausa</span></div>';
    // barra de passos com nome: cada segmento leva direto ao passo
    var barra = document.createElement("ol"); barra.className = "ia-seg"; barra.setAttribute("aria-label", "Passos desta aula");
    var segs = passos.map(function (p, j) {
      var li = document.createElement("li"), b = document.createElement("button"), nn = document.createElement("span"), tt = document.createElement("span");
      var h = $("h2", p), titulo = h ? h.textContent.replace(/^\s*\d+\s*/, "") : "Passo " + (j + 1);
      b.type = "button"; b.title = titulo; nn.className = "n mono"; nn.textContent = j + 1; tt.className = "t"; tt.textContent = titulo;
      b.appendChild(nn); b.appendChild(tt); li.appendChild(b); barra.appendChild(li);
      b.addEventListener("click", function () { mostra(j, true); });
      return b;
    });
    wrap.parentNode.insertBefore(barra, wrap);
    wrap.parentNode.insertBefore(ctl, wrap.nextSibling);
    var bAnt = $('[data-a="ant"]', ctl), bProx = $('[data-a="prox"]', ctl), lbl = $(".ia-ctl-n", ctl), bInt = $(".ia-ctl-int", ctl);
    art.classList.add("js-passos");

    function mostra(k, rolar) {
      atual = Math.max(0, Math.min(n - 1, k));
      passos.forEach(function (p, j) { p.hidden = !inteira && j !== atual; });
      lbl.textContent = "Passo " + (atual + 1) + " de " + n;
      segs.forEach(function (b, j) { b.classList.toggle("feito", j < atual); if (j === atual) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); });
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
