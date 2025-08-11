document.addEventListener("DOMContentLoaded", function () {
  const popup = document.getElementById("popup");
  const step1 = document.getElementById("popup-step1");
  const step2 = document.getElementById("popup-step2");
  const nextBtn = document.getElementById("nextBtn");
  const skipBtn1 = document.getElementById("skipBtn1");
  const skipBtn2 = document.getElementById("skipBtn2");
  const planBtn = document.querySelector(".plan-btn");

  // Show popup on page load
  function openPopupStep1() {
    popup.style.display = "flex";
    step1.style.display = "block";
    step2.style.display = "none";
    popup.setAttribute("aria-hidden", "false");
  }
  openPopupStep1();

  // Next: go to step 2
  nextBtn.addEventListener("click", function () {
    step1.style.display = "none";
    step2.style.display = "block";
  });

  // Skip buttons close popup
  skipBtn1.addEventListener("click", closePopup);
  skipBtn2.addEventListener("click", closePopup);

  function closePopup() {
    popup.style.display = "none";
    popup.setAttribute("aria-hidden", "true");
  }

  // Allow reopen popup when clicking Plan Your Event
  if (planBtn) {
    planBtn.addEventListener("click", function (e) {
      e.preventDefault();
      openPopupStep1();
    });
  }

  // Event selection (click a card)
  document.querySelectorAll(".event-card").forEach(card => {
    card.addEventListener("click", function () {
      const eventType = this.dataset.event || this.textContent.trim();
      // You can replace this alert with any logic (save to form, send to server, etc.)
      alert("You selected: " + eventType);
      closePopup();
    });
  });

  // Optional: close popup if user presses Escape
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && popup.style.display === "flex") closePopup();
  });

  // Optional: clicking outside popup-box closes popup
  popup.addEventListener("click", function (ev) {
    if (ev.target === popup) closePopup();
  });
});
