const artworkForm = document.querySelector("#artwork-form");
const artistNameInput = document.querySelector("#artist-name");
const mediumUsedInput = document.querySelector("#medium-used");
const artTitleInput = document.querySelector("#art-title");
const artFileInput = document.querySelector("#art-file");
const imagePreview = document.querySelector("#image-preview");
const previewTitle = document.querySelector("#preview-title");
const previewArtist = document.querySelector("#preview-artist");
const previewMedium = document.querySelector("#preview-medium");

const registrationForm = document.querySelector("#registration-form");
const participantNameInput = document.querySelector("#participant-name");
const participantAgeInput = document.querySelector("#participant-age");
const artFormSelect = document.querySelector("#art-form");
const eligibilityNote = document.querySelector("#eligibility-note");
const registrationMessage = document.querySelector("#registration-message");

let previewImageUrl = "";

function showArtworkImage(file) {
  if (previewImageUrl) {
    URL.revokeObjectURL(previewImageUrl);
  }

  previewImageUrl = URL.createObjectURL(file);
  imagePreview.innerHTML = "";

  const image = document.createElement("img");
  image.src = previewImageUrl;
  image.alt = `Preview of ${file.name}`;
  imagePreview.appendChild(image);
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

artFileInput.addEventListener("change", () => {
  const file = artFileInput.files[0];

  if (!file) {
    imagePreview.innerHTML = "<span>No image selected yet</span>";
    return;
  }

  showArtworkImage(file);
});

artworkForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const artistName = artistNameInput.value.trim();
  const mediumUsed = mediumUsedInput.value.trim();
  const artTitle = artTitleInput.value.trim();
  const file = artFileInput.files[0];

  if (!file) {
    imagePreview.innerHTML = "<span>Please select an image file.</span>";
    return;
  }

  previewTitle.textContent = artTitle;
  previewArtist.textContent = `Artist: ${artistName}`;
  previewMedium.textContent = `Medium: ${mediumUsed}`;
  showArtworkImage(file);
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

  showRegistrationMessage(
    `${participantName} is eligible and registered for ${selectedArtForm}. Event date: 28th June 2026 at The Explorer, Salem - 7.`,
    "success",
  );
});
