const photoInputs = document.querySelectorAll(".photo-input");

photoInputs.forEach((input) => {
  input.addEventListener("change", () => {
    const file = input.files[0];
    if (!file) return;

    const card = input.closest(".photo-card");
    const preview = card.querySelector(".photo-preview");

    preview.src = URL.createObjectURL(file);
    card.classList.add("has-image");
  });
});

const musicInput = document.getElementById("music-input");
const audioPlayer = document.getElementById("audio-player");
const songName = document.getElementById("song-name");

musicInput.addEventListener("change", () => {
  const file = musicInput.files[0];
  if (!file) return;

  audioPlayer.src = URL.createObjectURL(file);
  songName.textContent = file.name.replace(/\.[^.]+$/, "");
  audioPlayer.load();
});