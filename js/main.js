    (function () {
      const navbar = document.getElementById("navbar");
      const menuToggle = document.getElementById("menuToggle");
      const navLinks = document.getElementById("navLinks");
      const contactForm = document.getElementById("contactForm");
      const formSuccess = document.getElementById("formSuccess");
      const courseModal = document.getElementById("courseModal");
      const modalTitle = document.getElementById("modalTitle");
      const modalDesc = document.getElementById("modalDesc");
      const modalClose = document.getElementById("modalClose");

      window.addEventListener("scroll", function () {
        navbar.classList.toggle("scrolled", window.scrollY > 20);
      });

      menuToggle.addEventListener("click", function () {
        menuToggle.classList.toggle("active");
        navLinks.classList.toggle("open");
        document.body.style.overflow = navLinks.classList.contains("open") ? "hidden" : "";
      });

      navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          menuToggle.classList.remove("active");
          navLinks.classList.remove("open");
          document.body.style.overflow = "";
        });
      });

      const fadeEls = document.querySelectorAll(".fade-in");
      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) entry.target.classList.add("visible");
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
      );
      fadeEls.forEach(function (el) { observer.observe(el); });

      document.querySelectorAll(".learn-more").forEach(function (btn) {
        btn.addEventListener("click", function () {
          modalTitle.textContent = btn.getAttribute("data-title");
          modalDesc.textContent = btn.getAttribute("data-desc");
          courseModal.classList.add("active");
          document.body.style.overflow = "hidden";
        });
      });

      function closeModal() {
        courseModal.classList.remove("active");
        document.body.style.overflow = "";
      }

      modalClose.addEventListener("click", closeModal);
      courseModal.addEventListener("click", function (e) {
        if (e.target === courseModal) closeModal();
      });
      document.getElementById("modalEnroll").addEventListener("click", closeModal);

      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && courseModal.classList.contains("active")) closeModal();
      });

      contactForm.addEventListener("submit", function (e) {
        e.preventDefault();
        formSuccess.classList.add("show");
        contactForm.reset();
        setTimeout(function () { formSuccess.classList.remove("show"); }, 5000);
      });
    })();
