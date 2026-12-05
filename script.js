const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));

const tabs = document.querySelectorAll(".tab");
const cards = document.querySelectorAll(".menu-card");
tabs.forEach(tab => tab.addEventListener("click", () => {
  tabs.forEach(item => {
    item.classList.remove("active");
    item.setAttribute("aria-selected", "false");
  });
  tab.classList.add("active");
  tab.setAttribute("aria-selected", "true");
  const category = tab.dataset.category;
  cards.forEach(card => {
    card.hidden = category !== "all" && card.dataset.type !== category;
  });
}));

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent("Website enquiry for Matir Putul Cafe");
  const body = encodeURIComponent(
    `Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`
  );
  // Replace this placeholder with the cafe's owner-approved email address.
  const recipient = "OWNER_EMAIL_TO_BE_CONFIRMED";
  if (recipient === "OWNER_EMAIL_TO_BE_CONFIRMED") {
    document.getElementById("formNote").textContent =
      "Demo only: the cafe's approved email address must be added before this form can send a message.";
    return;
  }
  window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
});