

const contentGrid = document.querySelector(".content-grid");
const sectionsToggle = document.querySelector("#sections-toggle");
const skillSearch = document.querySelector("#skill-search");
const searchMessage = document.querySelector("#search-message");
const contactToggle = document.querySelector("#contact-toggle");

let sectionsHidden = false;



function createElement(tag, text, className) {
    const element = document.createElement(tag);

    if (text !== undefined) {
        element.textContent = text;
    }

    if (className) {
        element.className = className;
    }

    return element;
}



fetch("./cv.json")
    .then(function (response) {
        if (!response.ok) {
            throw new Error("Nie udało się wczytać pliku cv.json");
        }

        return response.json();
    })
    .then(function (cv) {

        // 1. Nagłówek CV
        const header = createElement("header", undefined, "hero");
        const heroContent = createElement("div", undefined, "hero-content");

        heroContent.appendChild(
            createElement("p", "CURRICULUM VITAE", "eyebrow")
        );

        heroContent.appendChild(createElement("h1", cv.name));
        heroContent.appendChild(createElement("h2", cv.position));
        heroContent.appendChild(
            createElement("p", cv.description, "intro")
        );

        const contactLink = createElement(
            "a",
            "Skontaktuj się ze mną",
            "contact-button"
        );

        contactLink.href = "mailto:" + cv.contact.email;

        heroContent.appendChild(contactLink);
        header.appendChild(heroContent);

        contentGrid.before(header);


        
        const educationCard = createElement("section", undefined, "card");
        educationCard.appendChild(createElement("h2", "Wykształcenie"));

        cv.education.forEach(function (item) {
            const entry = createElement("article", undefined, "timeline-item");

            entry.appendChild(createElement("p", item.period, "date"));
            entry.appendChild(createElement("h3", item.title));
            entry.appendChild(createElement("p", item.place));

            educationCard.appendChild(entry);
        });

        contentGrid.appendChild(educationCard);


        const experienceCard = createElement("section", undefined, "card");
        experienceCard.appendChild(
            createElement("h2", "Doświadczenie zawodowe")
        );

        cv.experience.forEach(function (item) {
            const entry = createElement("article", undefined, "timeline-item");

            entry.appendChild(createElement("p", item.period, "date"));
            entry.appendChild(createElement("h3", item.title));
            entry.appendChild(createElement("p", item.place));

            const responsibilities = createElement("ul");

            item.responsibilities.forEach(function (responsibility) {
                responsibilities.appendChild(
                    createElement("li", responsibility)
                );
            });

            entry.appendChild(responsibilities);
            experienceCard.appendChild(entry);
        });

        contentGrid.appendChild(experienceCard);


        const skillsCard = createElement("section", undefined, "card");
        skillsCard.appendChild(createElement("h2", "Umiejętności"));

        const skillsList = createElement("ul", undefined, "skills-list");
        skillsList.id = "skills-list";

        cv.skills.forEach(function (skill) {
            skillsList.appendChild(createElement("li", skill));
        });

        skillsCard.appendChild(skillsList);
        contentGrid.appendChild(skillsCard);


        const contactCard = createElement("section", undefined, "card");
        contactCard.appendChild(createElement("h2", "Kontakt"));

        const contactDetails = createElement("div");
        contactDetails.id = "contact-details";
        contactDetails.hidden = true;

        const emailParagraph = createElement("p");
        emailParagraph.appendChild(document.createTextNode("E-mail: "));

        const emailLink = createElement("a", cv.contact.email);
        emailLink.href = "mailto:" + cv.contact.email;
        emailParagraph.appendChild(emailLink);

        contactDetails.appendChild(emailParagraph);

        const githubParagraph = createElement("p");
        githubParagraph.appendChild(document.createTextNode("GitHub: "));

        const githubLink = createElement("a", cv.contact.github);
        githubLink.href = cv.contact.github;
        githubLink.target = "_blank";
        githubLink.rel = "noopener noreferrer";
        githubParagraph.appendChild(githubLink);

        contactDetails.appendChild(githubParagraph);
        contactCard.appendChild(contactDetails);
        contentGrid.appendChild(contactCard);


        sectionsToggle.addEventListener("click", function () {
            sectionsHidden = !sectionsHidden;

            const sections = document.querySelectorAll(
                ".content-grid .card"
            );

            sections.forEach(function (section) {
                section.hidden = sectionsHidden;
            });

            sectionsToggle.textContent = sectionsHidden
                ? "Pokaż sekcje CV"
                : "Zwiń sekcje CV";
        });


        skillSearch.addEventListener("input", function () {
            const searchText = skillSearch.value.toLowerCase().trim();
            const skills = document.querySelectorAll("#skills-list li");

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

            searchMessage.textContent = visibleSkills === 0
                ? "Nie znaleziono umiejętności."
                : "";
        });


        contactToggle.addEventListener("click", function () {
            const contactDetails = document.querySelector("#contact-details");

            contactDetails.hidden = !contactDetails.hidden;

            contactToggle.textContent = contactDetails.hidden
                ? "Pokaż dane kontaktowe"
                : "Ukryj dane kontaktowe";
        });

    })
    .catch(function (error) {
        console.error(error);

        contentGrid.textContent =
            "Nie udało się wczytać CV. Sprawdź plik cv.json i uruchom stronę przez Live Server.";
    });