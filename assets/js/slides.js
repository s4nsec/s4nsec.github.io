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
  links.forEach((link) => {
    if (link.dataset.slide === id) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
  prev.disabled = index === 0;
  next.disabled = index === slides.length - 1;
}

function goTo(index) {
  if (slides[index]) track.scrollTo({ top: slides[index].offsetTop - track.offsetTop });
}

prev.addEventListener("click", () => goTo(current - 1));
next.addEventListener("click", () => goTo(current + 1));

document.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.target.closest("input, textarea, ninja-keys")) return;
  // On small screens a slide can be taller than the view: scroll through it before moving on
  const view = track.getBoundingClientRect();
  const slide = slides[current].getBoundingClientRect();
  if (event.key === "ArrowUp") {
    if (slide.top < view.top - 1) track.scrollBy({ top: -100 });
    else goTo(current - 1);
  } else if (event.key === "ArrowDown") {
    if (slide.bottom > view.bottom + 1) track.scrollBy({ top: 100 });
    else goTo(current + 1);
  } else return;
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
  { root: track, rootMargin: "-50% 0px" } // the slide crossing the middle of the view
);

// Start on the linked slide, so a reload does not reset the hash to the first one
const linked = slides.find((slide) => `#${slide.id}` === location.hash);
if (linked) track.scrollTo({ top: linked.offsetTop - track.offsetTop, behavior: "instant" });

slides.forEach((slide) => observer.observe(slide));
