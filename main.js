const STORAGE_KEYS = {
  artworks: "salemArtCircleArtworks",
  registrations: "salemArtCircleRegistrations",
};

const MAX_IMAGE_SIZE_BYTES = 900 * 1024;

const artworkForm = document.querySelector("#artwork-form");
const artistNameInput = document.querySelector("#artist-name");
const mediumUsedInput = document.querySelector("#medium-used");
const artTitleInput = document.querySelector("#art-title");
const artCategorySelect = document.querySelector("#art-category");
const artFileInput = document.querySelector("#art-file");
const imagePreview = document.querySelector("#image-preview");
const previewTitle = document.querySelector("#preview-title");
const previewArtist = document.querySelector("#preview-artist");
const previewMedium = document.querySelector("#preview-medium");
const previewCategory = document.querySelector("#preview-category");
const clearArtworksButton = document.querySelector("#clear-artworks");

const registrationForm = document.querySelector("#registration-form");
const participantNameInput = document.querySelector("#participant-name");
const participantAgeInput = document.querySelector("#participant-age");
const artFormSelect = document.querySelector("#art-form");
const eligibilityNote = document.querySelector("#eligibility-note");
const registrationMessage = document.querySelector("#registration-message");
const registrationsList = document.querySelector("#registrations-list");
const clearRegistrationsButton = document.querySelector("#clear-registrations");

function createId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function loadStoredList(key) {
  const storedValue = localStorage.getItem(key);

  if (!storedValue) {
    return [];
  }

  try {
    return JSON.parse(storedValue);
  } catch {
    return [];
  }
}

function saveStoredList(key, records) {
  localStorage.setItem(key, JSON.stringify(records));
}

function formatDateTime(value) {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function clearElement(element) {
  while (element.firstChild) {
    element.removeChild(element.firstChild);
  }
}

function createEmptyState(message) {
  const emptyState = document.createElement("p");
  emptyState.className = "empty-state";
  emptyState.textContent = message;
  return emptyState;
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.addEventListener("load", () => resolve(reader.result));
    reader.addEventListener("error", () => reject(reader.error));
    reader.readAsDataURL(file);
  });
}

function validateArtworkFile(file) {
  if (!file) {
    return "Please select an image file.";
  }

  if (!file.type.startsWith("image/")) {
    return "Please select a valid image file.";
  }

  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    return "Please select an image smaller than 900 KB for this browser-only demo.";
  }

  return "";
}

function showArtworkImage(imageDataUrl, altText) {
  clearElement(imagePreview);

  const image = document.createElement("img");
  image.src = imageDataUrl;
  image.alt = altText;
  imagePreview.appendChild(image);
}

function showArtworkPreview(artwork) {
  previewTitle.textContent = artwork.artTitle;
  previewArtist.textContent = `Artist: ${artwork.artistName}`;
  previewMedium.textContent = `Medium: ${artwork.mediumUsed}`;
  previewCategory.textContent = `Category: ${artwork.artCategory}`;
  showArtworkImage(artwork.imageDataUrl, `Preview of ${artwork.artTitle}`);
}

function renderCategoryGalleries() {
  const artworks = loadStoredList(STORAGE_KEYS.artworks);
  const galleryElements = document.querySelectorAll("[data-gallery]");

  galleryElements.forEach((gallery) => {
    const category = gallery.dataset.gallery;
    const categoryArtworks = artworks.filter((artwork) => artwork.artCategory === category);
    clearElement(gallery);

    if (categoryArtworks.length === 0) {
      gallery.appendChild(createEmptyState("No uploaded artwork yet."));
      return;
    }

    categoryArtworks.forEach((artwork) => {
      const card = document.createElement("article");
      card.className = "mini-artwork-card";

      const image = document.createElement("img");
      image.src = artwork.imageDataUrl;
      image.alt = artwork.artTitle;

      const copy = document.createElement("div");
      copy.className = "mini-artwork-copy";

      const title = document.createElement("h4");
      title.textContent = artwork.artTitle;

      const artist = document.createElement("p");
      artist.textContent = `Artist: ${artwork.artistName}`;

      const medium = document.createElement("p");
      medium.textContent = `Medium: ${artwork.mediumUsed}`;

      copy.append(title, artist, medium);
      card.append(image, copy);
      gallery.appendChild(card);
    });
  });
}

function showRegistrationMessage(message, type) {
  registrationMessage.textContent = message;
  registrationMessage.className = `message ${type}`;
}

function getSelectedMinimumAge() {
  const selectedOption = artFormSelect.selectedOptions[0];

  if (!selectedOption || !selectedOption.dataset.minAge) {
    return null;
  }

  return Number(selectedOption.dataset.minAge);
}

function renderRegistrations() {
  const registrations = loadStoredList(STORAGE_KEYS.registrations);
  clearElement(registrationsList);

  if (registrations.length === 0) {
    registrationsList.appendChild(createEmptyState("No participants registered yet."));
    return;
  }

  registrations.forEach((registration) => {
    const card = document.createElement("article");
    card.className = "registration-card";

    const name = document.createElement("span");
    name.innerHTML = "<strong>Name</strong>";
    name.append(registration.participantName);

    const age = document.createElement("span");
    age.innerHTML = "<strong>Age</strong>";
    age.append(String(registration.participantAge));

    const artForm = document.createElement("span");
    artForm.innerHTML = "<strong>Art form</strong>";
    artForm.append(registration.selectedArtForm);

    const registeredAt = document.createElement("span");
    registeredAt.innerHTML = "<strong>Registered</strong>";
    registeredAt.append(formatDateTime(registration.createdAt));

    card.append(name, age, artForm, registeredAt);
    registrationsList.appendChild(card);
  });
}

artFileInput.addEventListener("change", async () => {
  const file = artFileInput.files[0];
  const validationMessage = validateArtworkFile(file);

  if (validationMessage) {
    clearElement(imagePreview);
    imagePreview.appendChild(createEmptyState(validationMessage));
    return;
  }

  const imageDataUrl = await readFileAsDataUrl(file);
  showArtworkImage(imageDataUrl, `Preview of ${file.name}`);
});

artworkForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const artistName = artistNameInput.value.trim();
  const mediumUsed = mediumUsedInput.value.trim();
  const artTitle = artTitleInput.value.trim();
  const artCategory = artCategorySelect.value;
  const file = artFileInput.files[0];
  const validationMessage = validateArtworkFile(file);

  if (validationMessage) {
    clearElement(imagePreview);
    imagePreview.appendChild(createEmptyState(validationMessage));
    return;
  }

  const artwork = {
    id: createId("artwork"),
    artistName,
    mediumUsed,
    artTitle,
    artCategory,
    imageDataUrl: await readFileAsDataUrl(file),
    createdAt: new Date().toISOString(),
  };

  const artworks = loadStoredList(STORAGE_KEYS.artworks);

  try {
    saveStoredList(STORAGE_KEYS.artworks, [artwork, ...artworks]);
  } catch {
    clearElement(imagePreview);
    imagePreview.appendChild(
      createEmptyState("Browser storage is full. Clear saved artwork or use a smaller image."),
    );
    return;
  }

  showArtworkPreview(artwork);
  renderCategoryGalleries();
  artworkForm.reset();
});

artFormSelect.addEventListener("change", () => {
  const minimumAge = getSelectedMinimumAge();

  if (!minimumAge) {
    eligibilityNote.textContent = "Select an art form to see the minimum age.";
    return;
  }

  eligibilityNote.textContent = `Minimum age for ${artFormSelect.value} is ${minimumAge}.`;
});

registrationForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const participantName = participantNameInput.value.trim();
  const participantAge = Number(participantAgeInput.value);
  const selectedArtForm = artFormSelect.value;
  const minimumAge = getSelectedMinimumAge();

  if (!minimumAge || !selectedArtForm) {
    showRegistrationMessage("Please select an art form before registering.", "error");
    return;
  }

  if (!Number.isFinite(participantAge) || participantAge < 1) {
    showRegistrationMessage("Please enter a valid participant age.", "error");
    return;
  }

  if (participantAge < minimumAge) {
    showRegistrationMessage(
      `${participantName} is not eligible for ${selectedArtForm}. Minimum age is ${minimumAge}.`,
      "error",
    );
    return;
  }

  const registration = {
    id: createId("registration"),
    participantName,
    participantAge,
    selectedArtForm,
    createdAt: new Date().toISOString(),
  };

  const registrations = loadStoredList(STORAGE_KEYS.registrations);
  saveStoredList(STORAGE_KEYS.registrations, [registration, ...registrations]);

  showRegistrationMessage(
    `${participantName} is eligible and registered for ${selectedArtForm}. Event date: 28th June 2026 at The Explorer, Salem - 7.`,
    "success",
  );
  renderRegistrations();
  registrationForm.reset();
  eligibilityNote.textContent = "Select an art form to see the minimum age.";
});

clearArtworksButton.addEventListener("click", () => {
  if (!window.confirm("Clear all artwork saved in this browser?")) {
    return;
  }

  localStorage.removeItem(STORAGE_KEYS.artworks);
  renderCategoryGalleries();
  clearElement(imagePreview);
  imagePreview.appendChild(createEmptyState("No image selected yet"));
  previewTitle.textContent = "Artwork title will appear here";
  previewArtist.textContent = "Artist details will appear here.";
  previewMedium.textContent = "Medium details will appear here.";
  previewCategory.textContent = "Category details will appear here.";
});

clearRegistrationsButton.addEventListener("click", () => {
  if (!window.confirm("Clear all registrations saved in this browser?")) {
    return;
  }

  localStorage.removeItem(STORAGE_KEYS.registrations);
  renderRegistrations();
  showRegistrationMessage("Registration confirmation will appear here.", "");
});

renderCategoryGalleries();
renderRegistrations();
