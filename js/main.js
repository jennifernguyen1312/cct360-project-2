// Turn one destination from data.js into a catalogue card.
function destinationCard(destination) {
    return `
        <div class="col-12 md:col-6 lg:col-4">
            <article class="card destination-card h-100">
                <img class="destination-image"
                     src="${destination.image}"
                     alt="${destination.alt}">

                <div class="card-body d-flex flex-column">
                    <p class="category">${destination.category} · ${destination.country}</p>
                    <h3 class="card-title">${destination.title}</h3>
                    <p>${destination.description}</p>

                    <div class="card-actions d-flex flex-wrap gap-2 mt-auto">
                        <a class="btn-solid theme-primary"
                           href="detail.html?id=${destination.id}"
                           aria-label="View destination: ${destination.title}">
                            View destination
                        </a>

                        <button type="button"
                                class="btn-solid theme-primary save-btn"
                                data-id="${destination.id}"
                                aria-pressed="false">
                            Save
                        </button>
                    </div>
                </div>
            </article>
        </div>
    `;
}

const destinationList = document.querySelector("#destinationList");
const savedCount = document.querySelector("#savedCount");
const savedIds = [];

// Update the Save button and count when a card is saved or unsaved.
function toggleSave(event) {
    const button = event.target.closest(".save-btn");

    if (!button) {
        return;
    }

    const id = Number(button.dataset.id);
    const isSaved = button.classList.toggle("is-saved");

    if (isSaved) {
        savedIds.push(id);
        button.textContent = "Saved";
    } else {
        savedIds.splice(savedIds.indexOf(id), 1);
        button.textContent = "Save";
    }

    button.setAttribute("aria-pressed", isSaved);
    savedCount.textContent = savedIds.length;
}

if (destinationList) {
    destinationList.innerHTML = destinations.map(destinationCard).join("");
    destinationList.addEventListener("click", toggleSave);
}

const themeButton = document.querySelector("#themeBtn");

// Switch the page theme and update the theme button.
function toggleTheme() {
    const page = document.documentElement;
    const goDark = page.getAttribute("data-bs-theme") !== "dark";

    page.setAttribute("data-bs-theme", goDark ? "dark" : "light");
    themeButton.textContent = goDark ? "Light mode" : "Dark mode";
    themeButton.setAttribute("aria-pressed", goDark);
}

if (themeButton) {
    themeButton.addEventListener("click", toggleTheme);
}

// Fill the detail page using the ID in the destination link.
function showDestination() {
    const title = document.querySelector("#destinationTitle");

    if (!title) {
        return;
    }

    const params = new URLSearchParams(window.location.search);
    const id = Number(params.get("id"));
    const selected = destinations.find(destination => destination.id === id);
    const destination = selected || destinations[0];

    title.textContent = destination.title;
    document.title = destination.title + " | Somewhere Else";

    document.querySelector("#destinationDescription").textContent = destination.description;
    document.querySelector("#destinationCaption").textContent = destination.caption;
    document.querySelector("#destinationOverview").textContent = destination.overview;
    document.querySelector("#extraDetails").textContent = destination.extra;
    document.querySelector("#destinationCountry").textContent = destination.country;
    document.querySelector("#destinationType").textContent = destination.category;
    document.querySelector("#destinationBestFor").textContent = destination.bestFor;
    document.querySelector("#destinationStart").textContent = destination.start;
    document.querySelector("#destinationQuestion").textContent = destination.question;
    document.querySelector("#destinationAnswer").textContent = destination.answer;

    const image = document.querySelector("#destinationImage");
    image.src = destination.image;
    image.alt = destination.alt;

    const highlights = document.querySelector("#destinationHighlights");
    highlights.textContent = "";

    for (const highlight of destination.highlights) {
        const item = document.createElement("li");
        item.textContent = highlight;
        highlights.appendChild(item);
    }
}

showDestination();

const readMoreButton = document.querySelector("#readMoreBtn");
const extraDetails = document.querySelector("#extraDetails");

// Expand or collapse the extra paragraph on the same page.
function toggleDetails() {
    extraDetails.hidden = !extraDetails.hidden;
    readMoreButton.textContent = extraDetails.hidden ? "Read more" : "Read less";
    readMoreButton.setAttribute("aria-expanded", !extraDetails.hidden);
}

if (readMoreButton && extraDetails) {
    readMoreButton.addEventListener("click", toggleDetails);
}

const contactForm = document.querySelector("#contactForm");
const message = document.querySelector("#message");
const messageCount = document.querySelector("#messageCount");
const formStatus = document.querySelector("#formStatus");

// Update the character count as the visitor types or deletes text.
function updateMessageCount() {
    messageCount.textContent =
        `${message.value.length} / ${message.maxLength} characters`;
}

// Show the confirmation after the form passes validation.
function handleContactSubmit(event) {
    event.preventDefault();

    contactForm.reset();
    updateMessageCount();
    contactForm.hidden = true;
    formStatus.textContent = "Thanks for reaching out! Your message has been submitted.";
    formStatus.focus();
}

if (contactForm) {
    message.addEventListener("input", updateMessageCount);
    contactForm.addEventListener("submit", handleContactSubmit);
    updateMessageCount();
}