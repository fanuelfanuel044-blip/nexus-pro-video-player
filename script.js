
const video = document.getElementById("video");
const file = document.getElementById("file");
const library = document.getElementById("library");
const search = document.getElementById("search");
const cinema = document.getElementById("cinema");
const app = document.querySelector(".app");
const favoritesBtn = document.getElementById("favoritesBtn");
const progress = document.getElementById("progress");
const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");
const volume = document.getElementById("volume");
const volumeValue = document.getElementById("volumeValue");

let videos = [];
let currentIndex = -1;
let favorites = new Set();
let showingFavorites = false;
function formatTime(seconds) {
  const min = Math.floor(seconds / 60);
  const sec = Math.floor(seconds % 60);
  return min + ":" + String(sec).padStart(2, "0");
}

function playVideo(index) {
  if (index < 0 || index >= videos.length) return;

  currentIndex = index;
  video.src = videos[index].url;
  video.load();
  video.play().catch(error => console.log(error));
}

file.addEventListener("change", function() {
  Array.from(file.files).forEach(selectedFile => {
    const url = URL.createObjectURL(selectedFile);

    videos.push({
      name: selectedFile.name,
      url: url,
      favorite: false
    });

    const index = videos.length - 1;

    const item = document.createElement("div");
    item.className = "video-item";
    item.dataset.index = index;

    const playButton = document.createElement("button");
    playButton.className = "play-video";

    const thumbnail = document.createElement("video");
    thumbnail.src = url;
    thumbnail.muted = true;
    thumbnail.preload = "metadata";
    thumbnail.className = "thumbnail";

    const title = document.createElement("p");
    title.textContent = "▶ " + selectedFile.name;

    playButton.appendChild(thumbnail);
    playButton.appendChild(title);

    playButton.addEventListener("click", function() {
      playVideo(index);
    });

    const favoriteButton = document.createElement("button");
    favoriteButton.className = "favorite-toggle";
    favoriteButton.textContent = "☆";

    favoriteButton.addEventListener("click", function() {
      videos[index].favorite = !videos[index].favorite;
      favoriteButton.textContent =
        videos[index].favorite ? "★" : "☆";

      updateLibraryVisibility();
    });

    item.appendChild(playButton);
    item.appendChild(favoriteButton);
    library.appendChild(item);
  });

  file.value = "";
});


document.getElementById("next").addEventListener("click", function() {
  playVideo(currentIndex + 1);
});
function updateLibraryVisibility() {
  const value = search.value.toLowerCase();

  document.querySelectorAll(".video-item").forEach(item => {
    const index = Number(item.dataset.index);
    const videoData = videos[index];

    const matchesSearch = videoData.name.toLowerCase().includes(value);
    const matchesFavorites = !showingFavorites || videoData.favorite;

    item.style.display =
      matchesSearch && matchesFavorites ? "flex" : "none";
  });
}

search.addEventListener("input", updateLibraryVisibility);

favoritesBtn.addEventListener("click", function() {
  showingFavorites = !showingFavorites;
  favoritesBtn.textContent = showingFavorites ? "★ Favoris" : "☆ Favoris";
  updateLibraryVisibility();
});
document.getElementById("previous").addEventListener("click", function() {
  playVideo(currentIndex - 1);
});

video.addEventListener("loadedmetadata", function() {
  duration.textContent = formatTime(video.duration);
});

video.addEventListener("timeupdate", function() {
  if (!video.duration) return;

  progress.value = video.currentTime / video.duration * 100;
  currentTime.textContent = formatTime(video.currentTime);
});

progress.addEventListener("input", function() {
  if (video.duration) {
    video.currentTime = progress.value / 100 * video.duration;
  }
});

volume.addEventListener("input", function() {
  video.volume = volume.value / 100;
  volumeValue.textContent = volume.value + "%";
});

cinema.addEventListener("click", function() {
  app.classList.toggle("cinema-mode");
});
