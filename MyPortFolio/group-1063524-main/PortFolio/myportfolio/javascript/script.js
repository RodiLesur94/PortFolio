// script.js

// Apparition des sections et cartes avec fade + translate + scale
function revealOnScroll() {
  const elements = document.querySelectorAll("section, .project-card, #hero");
  
  elements.forEach(el => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;
    const revealPoint = 150;
    
    if(elementTop < windowHeight - revealPoint){
      el.classList.add("visible");
    }
  });
}

// Animation des compétences avec effet cascade
function revealSkills() {
  const skills = document.querySelectorAll(".skills-list li");
  skills.forEach((skill, index) => {
    setTimeout(() => {
      skill.classList.add("visible");
    }, index * 150); // décalage de 150ms entre chaque compétence
  });
}

// Header dynamique
const header = document.querySelector("header");
window.addEventListener("scroll", () => {
  if(window.scrollY > 50){
    header.style.backgroundColor = "rgba(1,50,32,0.9)";
    header.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";
  } else {
    header.style.backgroundColor = "#013220";
    header.style.boxShadow = "none";
  }
});

// Appel des fonctions au scroll et au chargement
window.addEventListener("scroll", () => {
  revealOnScroll();
  revealSkills();
});
window.addEventListener("load", () => {
  revealOnScroll();
  revealSkills();
});
