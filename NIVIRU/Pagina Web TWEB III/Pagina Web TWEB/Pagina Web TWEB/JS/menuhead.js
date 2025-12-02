const btnMenu = document.getElementById("btnMenu");
  const menuNav = document.querySelector("nav ul");

  btnMenu.addEventListener("click", () => {
    menuNav.style.display = 
      menuNav.style.display === "flex" ? "none" : "flex";
  });
