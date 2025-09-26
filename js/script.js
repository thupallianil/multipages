// Contact form validation
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const messageEl = document.getElementById("formMessage");

  if(form) {
    form.addEventListener("submit", function(e) {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      if(name === "" || email === "" || message === "") {
        messageEl.textContent = "All fields are required!";
        messageEl.style.color = "red";
      } else {
        messageEl.textContent = "Form submitted successfully!";
        messageEl.style.color = "green";
        form.reset();
      }
    });
  }
});
