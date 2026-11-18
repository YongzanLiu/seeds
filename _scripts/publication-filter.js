// Filter the publication list using the same types as its server-rendered badges.
{
  const initializePublicationFilters = () => {
    const page = document.querySelector(".publications-page");
    const controls = page?.querySelector(".publication-filters");
    if (!controls) return;

    const buttons = [...controls.querySelectorAll("[data-publication-filter]")];
    const years = [...page.querySelectorAll(".publication-year")];
    const yearLinks = [...page.querySelectorAll(".publication-years a")];
    const status = page.querySelector(".publication-filter-status");

    const filterPublications = (type) => {
      let number = 1;

      for (const year of years) {
        const entries = [...year.querySelectorAll(".publication-entry")];
        const visibleEntries = [];
        year.querySelector(".publication-list").start = number;

        for (const entry of entries) {
          entry.hidden = type !== "all" && entry.dataset.publicationType !== type;
          entry.classList.remove("publication-entry-last");
          if (entry.hidden) {
            entry.removeAttribute("value");
          } else {
            entry.value = number++;
            visibleEntries.push(entry);
          }
        }

        year.hidden = visibleEntries.length === 0;
        visibleEntries.at(-1)?.classList.add("publication-entry-last");
      }

      for (const link of yearLinks) {
        link.hidden = document.getElementById(link.hash.slice(1)).hidden;
      }

      for (const button of buttons) {
        button.setAttribute("aria-pressed", String(button.dataset.publicationFilter === type));
      }

      const count = number - 1;
      const label = type === "all" ? "" : buttons.find(button => button.dataset.publicationFilter === type).textContent.trim() + " ";
      status.textContent = count + " " + label + (count === 1 ? "publication" : "publications") + " shown.";
    };

    for (const button of buttons) {
      button.addEventListener("click", () => filterPublications(button.dataset.publicationFilter));
    }

    filterPublications("all");
    controls.hidden = false;
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializePublicationFilters, { once: true });
  } else {
    initializePublicationFilters();
  }
}
