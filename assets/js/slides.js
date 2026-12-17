// One-page slider: the track scrolls and snaps natively (see _sass/_slides.scss).
// This adds the arrows, keyboard control, and the active state of nav links and dots.
const track = document.getElementById("slides");
const slides = Array.from(track.children);
const links = document.querySelectorAll("[data-slide]");
const prev = document.getElementById("slide-prev");
const next = document.getElementById("slide-next");
let current = 0;

function setActive(index) {
  current = index;
  const id = slides[index].id;
  slides.forEach((slide, i) => slide.classList.toggle("active", i === index));
  links.forEach((link) => {
    if (link.dataset.slide === id) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
  prev.disabled = index === 0;
  next.disabled = index === slides.length - 1;
}

function goTo(index) {
  if (slides[index]) track.scrollTo({ left: slides[index].offsetLeft - track.offsetLeft });
}

prev.addEventListener("click", () => goTo(current - 1));
next.addEventListener("click", () => goTo(current + 1));

document.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.target.closest("input, textarea, ninja-keys")) return;
  if (event.key === "ArrowLeft") goTo(current - 1);
  else if (event.key === "ArrowRight") goTo(current + 1);
  else return;
  event.preventDefault();
});

// Close the mobile menu after choosing a slide
$("#navbarNav [data-slide]").on("click", () => $("#navbarNav").collapse("hide"));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      setActive(slides.indexOf(entry.target));
      history.replaceState(null, "", `#${entry.target.id}`);
    });
  },
  { root: track, threshold: 0.6 }
);

track.classList.add("slides-ready");
slides.forEach((slide) => observer.observe(slide));
