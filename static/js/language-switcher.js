// The links and dropdown work without JavaScript; these handlers close the
// native disclosure when clicking outside, pressing Escape or leaving it.
document.querySelectorAll("[data-language-switcher]").forEach(function (menu) {
  var trigger = menu.querySelector("summary");

  document.addEventListener("click", function (event) {
    if (menu.open && !menu.contains(event.target)) {
      menu.open = false;
    }
  });

  menu.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && menu.open) {
      event.preventDefault();
      menu.open = false;
      if (trigger) trigger.focus();
    }
  });

  menu.addEventListener("focusout", function (event) {
    if (event.relatedTarget && !menu.contains(event.relatedTarget)) {
      menu.open = false;
    }
  });
});
