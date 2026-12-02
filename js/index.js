(function () {
  // Cada carrossel é uma lista de fotos. Para adicionar fotos, preencha o campo src.
  var carrosseis = {
    nascimento: {
      titulo: "14/10/2004 - Game Start",
      fotos: [
        { src: "", legenda: "Foto 1 - legenda aqui" },
        { src: "", legenda: "Foto 2 - legenda aqui" },
        { src: "", legenda: "Foto 3 - legenda aqui" }
      ]
    }
  };

  var dlg = document.getElementById("carrossel");
  var palco = document.getElementById("palco");
  var legenda = document.getElementById("legenda");
  var pontos = document.getElementById("pontos");
  var titulo = document.getElementById("carrossel-titulo");
  var fotos = [];
  var atual = 0;

  function mostrar(i) {
    atual = (i + fotos.length) % fotos.length;
    var f = fotos[atual];
    palco.innerHTML = "";
    if (f.src) {
      var img = document.createElement("img");
      img.src = f.src;
      img.alt = f.legenda;
      palco.appendChild(img);
    } else {
      var v = document.createElement("div");
      v.className = "vazio";
      v.textContent = "Espaço para a foto " + (atual + 1);
      palco.appendChild(v);
    }
    legenda.textContent = f.legenda;
    for (var k = 0; k < pontos.children.length; k++) {
      pontos.children[k].setAttribute("aria-current", k === atual ? "true" : "false");
    }
  }

  function abrir(chave) {
    var c = carrosseis[chave];
    if (!c) return;
    fotos = c.fotos;
    titulo.textContent = c.titulo;
    pontos.innerHTML = "";
    fotos.forEach(function (_, k) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "ponto";
      b.setAttribute("aria-label", "Ir para a foto " + (k + 1));
      b.addEventListener("click", function () { mostrar(k); });
      pontos.appendChild(b);
    });
    mostrar(0);
    dlg.showModal();
  }

  document.querySelectorAll("[data-abrir]").forEach(function (el) {
    el.addEventListener("click", function () { abrir(el.getAttribute("data-abrir")); });
    el.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); abrir(el.getAttribute("data-abrir")); }
    });
  });

  document.getElementById("anterior").addEventListener("click", function () { mostrar(atual - 1); });
  document.getElementById("proxima").addEventListener("click", function () { mostrar(atual + 1); });
  document.getElementById("fechar").addEventListener("click", function () { dlg.close(); });

  // Clicar fora da janela fecha
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });

  // Setas do teclado
  dlg.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") mostrar(atual - 1);
    if (e.key === "ArrowRight") mostrar(atual + 1);
  });

  // Deslizar o dedo no celular
  var x0 = null;
  palco.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  palco.addEventListener("touchend", function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) mostrar(atual + (dx < 0 ? 1 : -1));
    x0 = null;
  });
})();