function animateCards() {
  document.querySelectorAll('.card').forEach(card => {
    const rect = card.getBoundingClientRect();
    if (rect.top < window.innerHeight - 60) {
      card.classList.add("visible");
    }
  });
}
window.addEventListener("scroll", animateCards);
window.addEventListener("load", animateCards);

const btnTopo = document.createElement("button");
btnTopo.id = "topo";
btnTopo.innerHTML = "↑";
btnTopo.style.position = "fixed";
btnTopo.style.bottom = "20px";
btnTopo.style.right = "20px";
btnTopo.style.display = "none";
btnTopo.style.padding = "10px 14px";
btnTopo.style.borderRadius = "50%";
btnTopo.style.border = "none";
btnTopo.style.background = "#4285f4";
btnTopo.style.color = "#fff";
btnTopo.style.cursor = "pointer";
document.body.appendChild(btnTopo);

window.addEventListener("scroll", () => {
  btnTopo.style.display = window.scrollY > 200 ? "block" : "none";
});

btnTopo.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
