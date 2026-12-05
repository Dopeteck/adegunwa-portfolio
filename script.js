(() => {
  const button = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  if (button && nav) {
    button.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      button.setAttribute("aria-expanded", String(open));
      button.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      button.setAttribute("aria-expanded", "false");
      button.setAttribute("aria-label", "Open navigation");
    }));
  }
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
  const form = document.getElementById("contact-form");
  if (form) form.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const type = String(data.get("type") || "Enquiry").trim();
    const message = String(data.get("message") || "").trim();
    const subject = encodeURIComponent(type + " — enquiry from " + name);
    const body = encodeURIComponent("Hello Ologbenla,\n\nMy name is " + name + ".\n\nI'm contacting you about: " + type + ".\n\n" + message + "\n\nThank you.");
    window.location.href = "mailto:ologbenlaadegunwa@gmail.com?subject=" + subject + "&body=" + body;
  });
})();