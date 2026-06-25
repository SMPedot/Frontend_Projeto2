const songName = document.getElementById("song-name");
const bandName = document.getElementById("band-name");
const song = document.getElementById("audio");
const cover = document.getElementById("cover");
const play = document.getElementById("play");

const Ride = {
  songName: "Ride",
  artist: "Twenty One Pilots",
  file: "Twenty_One_Pilots-Ride",
};

const Stressed_Out = {
  songName: "Stressed Out",
  artist: "Twenty One Pilots",
  file: "Twenty_One_Pilots-Stressed_Out",
};

const Heathens = {
  songName: "Heathens",
  artist: "Twenty One Pilots",
  file: "Twenty_One_Pilots-Heathens",
};

let isPlaying = false;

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

play.addEventListener("click", playPauseDecider);
