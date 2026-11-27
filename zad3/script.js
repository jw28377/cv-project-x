
// Zadanie 3 - interakcje JavaScript

// 1. Rozwijanie i zwijanie sekcji CV

const sectionsToggle = document.querySelector("#sections-toggle");
const sections = document.querySelectorAll(".content-grid .card");

let sectionsHidden = false;

sectionsToggle.addEventListener("click", function () {
    sectionsHidden = !sectionsHidden;

    sections.forEach(function (section) {
        section.hidden = sectionsHidden;
    });

    if (sectionsHidden) {
        sectionsToggle.textContent = "Pokaż sekcje CV";
    } else {
        sectionsToggle.textContent = "Zwiń sekcje CV";
    }
});


// 2. Filtrowanie umiejętności

const skillSearch = document.querySelector("#skill-search");
const skills = document.querySelectorAll("#skills-list li");
const searchMessage = document.querySelector("#search-message");

skillSearch.addEventListener("input", function () {
    const searchText = skillSearch.value.toLowerCase().trim();

    let visibleSkills = 0;

    skills.forEach(function (skill) {
        const skillText = skill.textContent.toLowerCase();

        if (skillText.includes(searchText)) {
            skill.hidden = false;
            visibleSkills++;
        } else {
            skill.hidden = true;
        }
    });

    if (visibleSkills === 0) {
        searchMessage.textContent = "Nie znaleziono umiejętności.";
    } else {
        searchMessage.textContent = "";
    }
});


// 3. Pokazywanie i ukrywanie danych kontaktowych

const contactToggle = document.querySelector("#contact-toggle");
const contactDetails = document.querySelector("#contact-details");

contactToggle.addEventListener("click", function () {
    const isHidden = contactDetails.hidden;

    contactDetails.hidden = !isHidden;

    if (contactDetails.hidden) {
        contactToggle.textContent = "Pokaż dane kontaktowe";
    } else {
        contactToggle.textContent = "Ukryj dane kontaktowe";
    }
});
