const headerNav = document.querySelector(".header-content-nav");
const headerButton = document.querySelector(".header-content-nav-close");
headerButton.addEventListener("click", (e) => {
  headerButton.classList.toggle("active");
  headerNav.classList.toggle("activeNav");
});
const header = document.querySelector("header");
// const ul = header.querySelector("ul");
// const a = ul.querySelectorAll("a");
header.addEventListener("click", (e) => {
  if (
    e.target.tagName.toLowerCase() == "li" ||
    e.target.tagName.toLowerCase() == "img" ||
    e.target.tagName.toLowerCase() == "a"
  ) {
    if (e.target.id) {
      const sections = document.getElementsByTagName("section");
      console.log(sections);
      for (let i = 0; i < sections.length; i++) {
        if (sections[i].id == e.target.id) {
          sections[i].scrollIntoView({ behavior: "smooth" });
        }
      }
      sessionStorage.setItem("scroll", e.target.id);
      setTimeout(() => {
        sessionStorage.removeItem("scroll");
      }, 500);
    }
  }
});
const footer = document.querySelector("footer");
footer.addEventListener("click", (e) => {
  if (
    e.target.tagName.toLowerCase() == "li" ||
    e.target.tagName.toLowerCase() == "a"
  ) {
    if (e.target.id) {
      const sections = document.getElementsByTagName("section");
      for (let i = 0; i < sections.length; i++) {
        if (sections[i].id == e.target.id) {
          sections[i].scrollIntoView({ behavior: "smooth" });
        }
      }
      sessionStorage.setItem("scroll", e.target.id);
      setTimeout(() => {
        sessionStorage.removeItem("scroll");
      }, 500);
    }
  }
});
