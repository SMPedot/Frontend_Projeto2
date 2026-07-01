const songName = document.getElementById("song-name");
const bandName = document.getElementById("band-name");
const song = document.getElementById("audio");
const cover = document.getElementById("cover");
const play = document.getElementById("play");
const next = document.getElementById("next");
const previous = document.getElementById("previous");
const currentProgress = document.getElementById("current-progress");
const progressContainer = document.getElementById("progressContainer");
const shuffleButton = document.getElementById("shuffle");
const repeatButton = document.getElementById("repeat");
const songTime = document.getElementById("song-time");
const totalTime = document.getElementById("total-time");

const Ride = {
  songName: "Ride",
  artist: "Twenty One Pilots",
  file: "Twenty_One_Pilots_Ride",
};

const Stressed_Out = {
  songName: "Stressed Out",
  artist: "Twenty One Pilots",
  file: "Twenty_One_Pilots_Stressed_Out",
};

const Heathens = {
  songName: "Heathens",
  artist: "Twenty One Pilots",
  file: "Twenty_One_Pilots_Heathens",
};

let isPlaying = false;
let isShuffled = false;
let RepeatOn = false;
const originalPlaylist = [Ride, Stressed_Out, Heathens];
let sortedPlaylist = [...originalPlaylist];
let index = 0;

function playSong() {
  play.querySelector(".bi").classList.remove("bi-play-circle-fill");
  play.querySelector(".bi").classList.add("bi-pause-circle-fill");
  song.play();
  isPlaying = true;
}

function pauseSong() {
  play.querySelector(".bi").classList.remove("bi-pause-circle-fill");
  play.querySelector(".bi").classList.add("bi-play-circle-fill");
  song.pause();
  isPlaying = false;
}

function playPauseDecider() {
  if (isPlaying === true) {
    pauseSong();
  } else {
    playSong();
  }
}

function initializeSong() {
  cover.src = `images/${sortedPlaylist[index].file}.jpg`;
  song.src = `songs/${sortedPlaylist[index].file}.mp3`;
  songName.innerText = sortedPlaylist[index].songName;
  bandName.innerText = sortedPlaylist[index].artist;
}

function previousSong() {
  if (index === 0) {
    index = sortedPlaylist.length - 1;
  } else {
    index -= 1;
  }
  initializeSong();
  playSong();
}

function nextSong() {
  if (index === sortedPlaylist.length - 1) {
    index = 0;
  } else {
    index += 1;
  }
  initializeSong();
  playSong();
}

function updateProgressBar() {
  const barWidth = (song.currentTime / song.duration) * 100;
  currentProgress.style.setProperty("--progress", `${barWidth}%`);
}

function jumpTo(event) {
  const widht = progressContainer.clientWidth;
  const clickPosition = event.offsetX;
  const jumpToTime = (clickPosition / widht) * song.duration;
  song.currentTime = jumpToTime;
}

function shuffleArray(preShuffledArray) {
  const size = preShuffledArray.length;
  let currentIndex = size - 1;
  while (currentIndex > 0) {
    let randomIndex = Math.floor(Math.random() * size);
    let aux = preShuffledArray[currentIndex];
    preShuffledArray[currentIndex] = preShuffledArray[randomIndex];
    preShuffledArray[randomIndex] = aux;
    currentIndex -= 1;
  }
}

function shuffleButtonClicked() {
  if (isShuffled === false) {
    isShuffled = true;
    shuffleArray(sortedPlaylist);
    shuffleButton.classList.add("button-active");
  } else {
    isShuffled = false;
    sortedPlaylist = [...originalPlaylist];
    shuffleButton.classList.remove("button-active");
  }
}

function repeatButtonClicked() {
  if (RepeatOn === false) {
    RepeatOn = true;
    song.loop = true;
    repeatButton.classList.add("button-active");
  } else {
    RepeatOn = false;
    song.loop = false;
    repeatButton.classList.remove("button-active");
  }
}

function nextOrRepeat() {
  if (RepeatOn === false) {
    nextSong();
  } else {
    playSong();
  }
}

function toHHMMSS(originalNumber) {
  let hours = Math.floor(originalNumber / 3600);
  let minutes = Math.floor((originalNumber - hours * 3600) / 60);
  let seconds = Math.floor(originalNumber - hours * 3600 - minutes * 60);
}

function updateCurrentTime() {
  songTime.innerText = formatTime(song.currentTime);
}

function updateTotalTime() {
  totalTime.innerText = formatTime(song.duration);
}

initializeSong();

play.addEventListener("click", playPauseDecider);
previous.addEventListener("click", previousSong);
next.addEventListener("click", nextSong);
song.addEventListener("timeupdate", updateProgressBar);
song.addEventListener("ended", nextOrRepeat);
song.addEventListener("loadedmetadata", updateTotalTime);
progressContainer.addEventListener("click", jumpTo);
shuffleButton.addEventListener("click", shuffleButtonClicked);
repeatButton.addEventListener("click", repeatButtonClicked);
