(function () {
  "use strict";

  /* Links do WhatsApp (todos os botões com a classe js-wa) */
  var waUrl = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(MENSAGEM_WHATSAPP);
  document.querySelectorAll(".js-wa").forEach(function (a) {
    a.href = waUrl;
    a.target = "_blank";
    a.rel = "noopener";
  });

  /* Ano do rodapé */
  var ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();

  /* Menu do celular */
  var btn = document.getElementById("menuBtn");
  var menu = document.getElementById("menu");
  function fecharMenu() { menu.classList.remove("aberto"); btn.setAttribute("aria-expanded", "false"); }
  btn.addEventListener("click", function () {
    var aberto = menu.classList.toggle("aberto");
    btn.setAttribute("aria-expanded", aberto ? "true" : "false");
  });
  menu.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", fecharMenu); });

  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt) e.textContent = txt;
    return e;
  }

  /* Obras */
  var lista = document.getElementById("listaObras");
  if ((OBRAS || []).length === 1) lista.classList.add("obras--uma");
  (OBRAS || []).forEach(function (obra, i) {
    var card = el("article", "obra");
    var capa = el("button", "obra__capa");
    capa.type = "button";
    capa.setAttribute("aria-label", "Ver fotos de " + obra.nome);
    var img = el("img");
    img.src = "assets/img/" + obra.fotos[0].arquivo;
    img.alt = obra.fotos[0].legenda || obra.nome;
    img.loading = "lazy";
    capa.appendChild(img);
    capa.appendChild(el("span", "obra__selo", i === 0 ? "Uma das nossas obras" : "Obra ACABARTE"));
    if (obra.fotos.length > 1) capa.appendChild(el("span", "obra__qtd", "Ver " + obra.fotos.length + " fotos"));
    capa.addEventListener("click", function () { abrirGaleria(obra, 0); });
    card.appendChild(capa);
    var txt = el("div", "obra__txt");
    txt.appendChild(el("h3", "", obra.nome));
    txt.appendChild(el("p", "obra__local", obra.local));
    txt.appendChild(el("p", "", obra.descricao));
    if (obra.fotos.length > 1) {
      var minis = el("div", "obra__minis");
      obra.fotos.forEach(function (f, k) {
        var b = el("button"); b.type = "button"; b.setAttribute("aria-label", "Ampliar: " + (f.legenda || obra.nome));
        var m = el("img"); m.src = "assets/img/" + f.arquivo; m.alt = ""; m.loading = "lazy";
        b.appendChild(m); b.addEventListener("click", function () { abrirGaleria(obra, k); });
        minis.appendChild(b);
      });
      txt.appendChild(minis);
    }
    if (obra.aviso || obra.ilustrativa) txt.appendChild(el("p", "obra__aviso", obra.aviso || "Imagens ilustrativas"));
    var dep = obra.depoimento;
    if (dep && dep.texto) {
      var fig = el("figure", "obra__dep");
      fig.appendChild(el("blockquote", "", "“" + dep.texto + "”"));
      var cap = el("figcaption");
      var av;
      if (dep.foto) { av = el("img", "obra__dep-foto"); av.src = "assets/img/" + dep.foto; av.alt = dep.nome; av.loading = "lazy"; }
      else { av = el("span", "obra__dep-foto", dep.nome.split(" ").map(function (p) { return p[0]; }).slice(0, 2).join("")); av.setAttribute("aria-hidden", "true"); }
      cap.appendChild(av);
      var quem = el("span", "obra__dep-quem");
      quem.appendChild(el("strong", "", dep.nome));
      if (dep.detalhe) quem.appendChild(el("span", "", dep.detalhe));
      cap.appendChild(quem);
      fig.appendChild(cap);
      txt.appendChild(fig);
    }
    card.appendChild(txt);
    lista.appendChild(card);
  });

  /* Depoimentos: a seção só aparece se houver algum */
  var deps = (DEPOIMENTOS || []).filter(function (d) { return d && d.texto; });
  if (deps.length) {
    var secao = document.getElementById("depoimentos");
    var box = document.getElementById("listaDepoimentos");
    deps.forEach(function (d) {
      var f = el("figure", "depoimento");
      f.appendChild(el("blockquote", "", d.texto));
      var cap = el("figcaption");
      cap.appendChild(el("strong", "", d.nome));
      if (d.obra) cap.appendChild(el("span", "", d.obra));
      f.appendChild(cap);
      box.appendChild(f);
    });
    secao.hidden = false;
  }

  /* Galeria (lightbox) */
  var lb = document.getElementById("lightbox");
  var lbImg = document.getElementById("lbImg");
  var lbLeg = document.getElementById("lbLegenda");
  var atual = null, idx = 0, origem = null;
  function mostrar() {
    var f = atual.fotos[idx];
    lbImg.src = "assets/img/" + f.arquivo;
    lbImg.alt = f.legenda || atual.nome;
    lbLeg.textContent = (f.legenda || atual.nome) + "  ·  " + (idx + 1) + "/" + atual.fotos.length;
  }
  function abrirGaleria(obra, i) {
    origem = document.activeElement;
    atual = obra; idx = i; mostrar();
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("lbFechar").focus();
  }
  function fechar() {
    lb.hidden = true;
    document.body.style.overflow = "";
    if (origem) origem.focus();
  }
  function passo(n) { idx = (idx + n + atual.fotos.length) % atual.fotos.length; mostrar(); }
  document.getElementById("lbFechar").addEventListener("click", fechar);
  document.getElementById("lbAnt").addEventListener("click", function () { passo(-1); });
  document.getElementById("lbProx").addEventListener("click", function () { passo(1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) fechar(); });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") fechar();
    if (e.key === "ArrowLeft") passo(-1);
    if (e.key === "ArrowRight") passo(1);
  });
  var x0 = null;
  lb.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) passo(dx < 0 ? 1 : -1);
    x0 = null;
  });
})();
