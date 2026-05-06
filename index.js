const image = document.getElementById("cover"),
  title = document.getElementById("music-title"),
  artist = document.getElementById("music-artist"),
  currentTimeEl = document.getElementById("current-time"),
  durationEl = document.getElementById("total-duration"),
  progress = document.getElementById("progress"),
  playerProgress = document.getElementById("player-progress"),
  prevBtn = document.getElementById("prev"),
  nextBtn = document.getElementById("next"),
  playBtn = document.getElementById("play"),
  background = document.getElementById("bg-img");

const music = new Audio();
const songs = [
  {
    path: "assets/song/1.mp3",
    displayName: "Lover Girl",
    cover: "assets/1.jpg",
    artist: "Laufey",
  },
  {
    path: "assets/song/2.mp3",
    displayName: "Hero Raider Jeans",
    cover: "assets/2.png",
    artist: "lil hero",
  },
  {
    path: "assets/song/3.mp3",
    displayName: "It's Been So Long",
    cover: "assets/3.png",
    artist: "The Living Tombstone",
  },
  {
    path: "assets/song/4.mp3",
    displayName: "Coming Home",
    cover: "assets/4.jpg",
    artist: "Beabadoobee",
  },
  {
    path: "assets/song/5.mp3",
    displayName: "rise the moon",
    cover: "assets/5.jpg",
    artist: "liana flores",
  },
  {
    path: "assets/song/6.mp3",
    displayName: "Stateside + Zara Larsson",
    cover: "assets/6.jpg",
    artist: "PinkPantheress",
  },
  {
    path: "assets/song/7.mp3",
    displayName: "Jump Up, Super Star!",
    cover: "assets/7.jpg",
    artist: "The Living Tombstone",
  },
  {
    path: "assets/song/8.mp3",
    displayName: "Catch Catch",
    cover: "assets/8.jpg",
    artist: "Yena",
  },
];

let musicIndex = 0;
let isPlaying = false;

function togglePlay() {
  if (isPlaying) {
    pauseMusic();
  } else {
    playMusic();
  }
}

function playMusic() {
  isPlaying = true;
  // Change play button icon
  playBtn.classList.replace("fa-play", "fa-pause");
  // Set button hover title
  playBtn.setAttribute("title", "Pause");
  music.play();
}

function pauseMusic() {
  isPlaying = false;
  // Change pause button icon
  playBtn.classList.replace("fa-pause", "fa-play");
  // Set button hover title
  playBtn.setAttribute("title", "Play");
  music.pause();
}

function loadMusic(song) {
  music.src = song.path;
  title.textContent = song.displayName;
  artist.textContent = song.artist;
  image.src = song.cover;
  background.src = song.cover;
}

function changeMusic(direction) {
  musicIndex = (musicIndex + direction + songs.length) % songs.length;
  loadMusic(songs[musicIndex]);
  playMusic();
}

function updateProgressBar() {
  const { duration, currentTime } = music;
  const progressPercent = (currentTime / duration) * 100;
  progress.style.width = `${progressPercent}%`;

  const formatTime = (time) => String(Math.floor(time)).padStart(2, "0");
  durationEl.textContent = `${formatTime(duration / 60)}:${formatTime(duration % 60)}`;
  currentTimeEl.textContent = `${formatTime(currentTime / 60)}:${formatTime(currentTime % 60)}`;
}

function setProgressBar(e) {
  const width = playerProgress.clientWidth;
  const clickX = e.offsetX;
  music.currentTime = (clickX / width) * music.duration;
}

playBtn.addEventListener("click", togglePlay);
prevBtn.addEventListener("click", () => changeMusic(-1));
nextBtn.addEventListener("click", () => changeMusic(1));
music.addEventListener("ended", () => changeMusic(1));
music.addEventListener("timeupdate", updateProgressBar);
playerProgress.addEventListener("click", setProgressBar);

loadMusic(songs[musicIndex]);
