/* ==========================================================
   PetLove Pet Shop - Interações
   ========================================================== */

/* ---------- CONFIGURAÇÃO (ALTERE AQUI) ----------
   Para usar um número real, troque whatsappNumber.
   Formato: código do país + DDD + número, só dígitos.
   Exemplo: 5511987654321 */
const CONFIG = {
  whatsappNumber: "5511999990000",
  phoneDisplay: "(11) 99999-0000"
};

/* Monta o link do WhatsApp com mensagem pronta */
function buildWhatsAppLink(message) {
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/* 1) Todos os elementos com data-wa viram links de WhatsApp */
document.querySelectorAll("[data-wa]").forEach((el) => {
  el.href = buildWhatsAppLink(el.dataset.wa);
  el.target = "_blank";
  el.rel = "noopener noreferrer";
});

/* 2) Telefone exibido e link tel: vêm da configuração */
document.querySelectorAll("[data-phone]").forEach((el) => {
  el.textContent = CONFIG.phoneDisplay;
});
document.querySelectorAll("[data-tel]").forEach((el) => {
  el.href = `tel:+${CONFIG.whatsappNumber}`;
});

/* 3) Menu mobile (hambúrguer) */
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

function setMenu(open) {
  nav.classList.toggle("is-open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
}

menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

/* 4) Sombra no cabeçalho ao rolar a página */
const header = document.getElementById("header");
window.addEventListener("scroll", () => {
  header.classList.toggle("is-scrolled", window.scrollY > 10);
}, { passive: true });

/* 5) Destaca no menu a seção que está na tela */
const navLinks = document.querySelectorAll(".nav__link");
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
    });
  });
}, { rootMargin: "-40% 0px -55% 0px" });

document.querySelectorAll("main section[id]").forEach((section) => observer.observe(section));

/* 6) Ano atual no rodapé */
document.getElementById("year").textContent = new Date().getFullYear();