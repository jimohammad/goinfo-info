(function () {
  var check = document.getElementById("nav-open");
  var nav = document.getElementById("site-nav");
  var toggle = document.querySelector(".nav-toggle");
  function sync() {
    var open = !!(check && check.checked);
    if (nav) nav.classList.toggle("is-open", open);
    if (toggle) toggle.setAttribute("aria-expanded", String(open));
  }
  if (check) {
    check.addEventListener("change", sync);
    sync();
  } else if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });
  }

  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-stuck", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }
})();
