/* ---------- reveal on scroll ---------- */

const io = new IntersectionObserver(
  (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

/* ---------- release pills ---------- */

// The version in the markup is the last release this page was edited for; it
// stays visible if the API is unreachable or rate-limited. When the request
// succeeds the pill follows the repository's latest release, so a new tag shows
// up here without a site edit.
const tagPattern = /^v\d+(\.\d+){1,3}$/;

for (const pill of document.querySelectorAll("[data-latest-release]")) {
  const repo = pill.dataset.latestRelease;
  fetch(`https://api.github.com/repos/${repo}/releases/latest`)
    .then((res) => (res.ok ? res.json() : null))
    .then((release) => {
      if (release && tagPattern.test(release.tag_name)) {
        pill.textContent = release.tag_name;
      }
    })
    .catch(() => {});
}

