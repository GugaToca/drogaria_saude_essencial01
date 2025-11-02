// util: seletor rápido
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

// ano no rodapé
$("#year").textContent = new Date().getFullYear();

// menu mobile
const menuToggle = $(".menu-toggle");
const navbar = $(".navbar");
menuToggle?.addEventListener("click", () => {
  navbar.classList.toggle("open");
});

// buscar (filtra cards por texto)
const form = $(".search");
form?.addEventListener("submit", (e) => {
  e.preventDefault();
  const term = $("#search").value.trim().toLowerCase();
  const cards = $$(".product");
  cards.forEach(card => {
    const tags = (card.dataset.tags || "").toLowerCase();
    const text = card.textContent.toLowerCase();
    const show = tags.includes(term) || text.includes(term) || term === "";
    card.style.display = show ? "" : "none";
  });
  toast(term ? `Filtrando por: "${term}"` : "Mostrando todos");
});

// adicionar ao carrinho (demo)
$$(".add-cart").forEach(btn => {
  btn.addEventListener("click", () => {
    const name = btn.dataset.product || "Produto";
    toast(`${name} adicionado ao carrinho`);
  });
});

// ações rápidas
$$(".quick-actions .icon-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const act = btn.dataset.action;
    if (act === "whatsapp") window.open("https://wa.me/5599999999999","_blank");
    if (act === "cart") toast("Seu carrinho está vazio (demo)");
  });
});

// botão voltar ao topo
const toTop = $(".to-top");
const onScroll = () => {
  const y = window.scrollY;
  toTop.style.display = y > 500 ? "grid" : "none";
  // sombra discreta no header quando rola
  $(".site-header").style.boxShadow = y > 4 ? "0 6px 16px rgba(0,0,0,.06)" : "0 2px 0 rgba(0,0,0,.03)";
};
window.addEventListener("scroll", onScroll);
toTop.addEventListener("click", () => window.scrollTo({top:0, behavior:"smooth"}));
onScroll();

// toast simples
let toastTimer;
function toast(text){
  const el = $("#toast");
  el.textContent = text;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=> el.classList.remove("show"), 2200);
}
