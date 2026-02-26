
document.addEventListener("DOMContentLoaded", function () {

  function switchVariant(type, value) {
    document.querySelectorAll("." + type).forEach(el => {
      el.style.display =
        el.dataset.variant === value ? "block" : "none";
    });
  }

  document.querySelectorAll("[data-structure]").forEach(btn => {
    btn.addEventListener("click", () =>
      switchVariant("structure", btn.dataset.structure)
    );
  });

  document.querySelectorAll("[data-module]").forEach(btn => {
    btn.addEventListener("click", () =>
      switchVariant("module", btn.dataset.module)
    );
  });

  let catCount = 0;
  document.getElementById("enhance").addEventListener("click", function () {
    const svg = document.getElementById("canvas");

    const cat = document.createElementNS("http://www.w3.org/2000/svg", "g");
    cat.setAttribute("transform", `translate(${100 + catCount * 60},350)`);

    cat.innerHTML = `
      <circle cx="20" cy="0" r="20" fill="none" stroke="#595bea" stroke-width="6"/>
      <circle cx="10" cy="-20" r="6" fill="#bbb3ff"/>
      <circle cx="30" cy="-20" r="6" fill="#bbb3ff"/>
    `;

    svg.appendChild(cat);
    catCount++;
  });

});
