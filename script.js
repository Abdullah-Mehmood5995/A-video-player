const video = document.querySelector('video')
const playBtn = document.querySelector('#play')
const stopBtn = document.querySelector('#stop')
const timeStamp = document.querySelector('#timestamp')
const progress = document.getElementById('progress');

let isUserSeeking = false;

function playVideo(){
const isPlaying = playBtn.querySelector('i').classList.contains('fa-play')

if(isPlaying){
  video.play()
  playBtn.querySelector('i').classList.remove('fa-play')
  playBtn.querySelector('i').classList.add('fa-pause')



}else{
  playBtn.querySelector('i').classList.remove('fa-pause')
   playBtn.querySelector('i').classList.add('fa-play')
  video.pause()
}

}

function showTime(){
  if (!isUserSeeking) {
    progress.value = (video.currentTime / video.duration) * 100;
  }


  // Get minutes
  let minutes = Math.floor(video.currentTime / 60);
  if (minutes < 10) {
    minutes = '0' + String(minutes);
  }

  let seconds = Math.floor(video.currentTime % 60);
  if (seconds < 10) {
    seconds = '0' + String(seconds);
  }

  timestamp.innerHTML = `${minutes}:${seconds}`;
}

function setProgress() {
  video.currentTime = (+progress.value * video.duration) / 100;
}



progress.addEventListener('click', setProgress);

video.addEventListener('timeupdate' , showTime)

playBtn.addEventListener('click' , playVideo)


stopBtn.addEventListener('click' , ()=>{
  video.pause()
  playBtn.querySelector('i').classList.remove('fa-pause')
  playBtn.querySelector('i').classList.add('fa-play')
  video.currentTime = 0
})

video.addEventListener('ended', () => {
  playBtn.querySelector('i').classList.remove('fa-pause');
  playBtn.querySelector('i').classList.add('fa-play');
});


progress.addEventListener('mousedown', () => {
  isUserSeeking = true;
});

progress.addEventListener('mouseup', () => {
  isUserSeeking = false;
  // video.currentTime = (+progress.value * video.duration) / 100;
});



// chat with claude

// okay i have question can we use same method that was used in our previous audio music player to display  video range or video progress bar or moving forward and backward with the help of methods like clientWidth offsetX etc just give me the answer in plain sentence

// 22:27
// Yes you can — that approach works for a custom styled div used as a progress bar, where you calculate the click position manually using offsetX and clientWidth and then set video.currentTime directly. But since you are using an HTML range input the browser already handles the dragging and value tracking for you, so the offsetX/clientWidth math is not needed here.