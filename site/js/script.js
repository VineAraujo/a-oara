/* ============================================================
   AÇOARA SERRALHERIA — script.js
   Menu mobile, animações de entrada e formulário → WhatsApp
   ============================================================ */

const NUMERO_WHATSAPP = "5541996662115"; // (41) 99666-2115 — Ywerson Lucas de Araujo

/* ---------- Menu mobile ---------- */
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  const aberto = nav.classList.toggle("aberto");
  menuBtn.classList.toggle("aberto", aberto);
  menuBtn.setAttribute("aria-expanded", aberto);
});

// Fecha o menu ao clicar em um link (mobile)
nav.querySelectorAll(".nav__link").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("aberto");
    menuBtn.classList.remove("aberto");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

/* ---------- Animação de entrada (scroll reveal) ---------- */
const observador = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visivel");
        observador.unobserve(entrada.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((el) => observador.observe(el));

/* ---------- Formulário de orçamento → WhatsApp ---------- */
const form = document.getElementById("formOrcamento");
const campoNome = document.getElementById("campoNome");
const campoServico = document.getElementById("campoServico");
const campoMensagem = document.getElementById("campoMensagem");

form.addEventListener("submit", (evento) => {
  evento.preventDefault();

  // Validação simples
  let valido = true;
  [campoNome, campoMensagem].forEach((campo) => {
    if (!campo.value.trim()) {
      campo.classList.add("erro");
      valido = false;
    } else {
      campo.classList.remove("erro");
    }
  });

  if (!valido) {
    campoNome.value.trim() ? campoMensagem.focus() : campoNome.focus();
    return;
  }

  const texto =
    `Olá! Meu nome é ${campoNome.value.trim()}.\n` +
    `Serviço: ${campoServico.value}.\n` +
    `Detalhes: ${campoMensagem.value.trim()}\n\n` +
    `(Enviado pelo site da Açoara Serralheria)`;

  const url = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(texto)}`;
  window.open(url, "_blank", "noopener");
});

// Remove o destaque de erro enquanto a pessoa digita
[campoNome, campoMensagem].forEach((campo) => {
  campo.addEventListener("input", () => campo.classList.remove("erro"));
});

/* ---------- Ano automático no rodapé ---------- */
document.getElementById("ano").textContent = new Date().getFullYear();
