function toggleMenu() {
    const nav = document.getElementById("navLinks");
    nav.style.display = nav.style.display === "flex" ? "none" : "flex";
    nav.style.flexDirection = "column";
    nav.style.gap = "20px";
  }
  
  // Smooth scroll
  function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
  }
  
  // Contact form validation
  function validateForm() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const msg = document.getElementById("formMsg");
  
    if (!name || !email || !message) {
      msg.style.color = "#ff6b6b";
      msg.innerText = "Please fill in all fields.";
      return false;
    }
  
    msg.style.color = "#3b82f6";
    msg.innerText = "Thanks! We’ll contact you soon.";
    return false;
  }
  
  // Reveal animation
  const revealElements = document.querySelectorAll(
    ".hero-content, .hero-visual, .split, .feature, .journey-card, .story-box, form"
  );
  
  revealElements.forEach(el => {
    el.style.opacity = 0;
    el.style.transform = "translateY(30px)";
    el.style.transition = "0.6s ease";
  });
  
  function revealOnScroll() {
    const trigger = window.innerHeight * 0.85;
    revealElements.forEach(el => {
      const top = el.getBoundingClientRect().top;
      if (top < trigger) {
        el.style.opacity = 1;
        el.style.transform = "translateY(0)";
      }
    });
  }
  
  window.addEventListener("scroll", revealOnScroll);
  window.addEventListener("load", revealOnScroll);
  