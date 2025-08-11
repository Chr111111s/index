  const menuBtn = document.getElementById("menuBtn");
      const menu = document.getElementById("menu");

      menuBtn.addEventListener("click", () => {
        menu.classList.toggle("active");
      });

      // Cierra el menú al hacer click fuera
      document.addEventListener("click", (e) => {
        if (!menu.contains(e.target) && !menuBtn.contains(e.target)) {
          menu.classList.remove("active");
        }
      });