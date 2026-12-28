const soundToggle=document.querySelector("#soundToggle");
let audioContext=null,oscillator=null,gain=null,playing=false;
soundToggle?.addEventListener("click",()=>{
  if(!playing){
    const AudioCtx=window.AudioContext||window.webkitAudioContext;
    if(!AudioCtx)return;
    audioContext=new AudioCtx();oscillator=audioContext.createOscillator();gain=audioContext.createGain();
    oscillator.type="sine";oscillator.frequency.value=174;gain.gain.value=.012;
    oscillator.connect(gain);gain.connect(audioContext.destination);oscillator.start();
    soundToggle.textContent="♫";soundToggle.classList.add("is-playing");playing=true;
  }else{
    oscillator?.stop();audioContext?.close();oscillator=null;audioContext=null;
    soundToggle.classList.remove("is-playing");playing=false;
  }
});
document.querySelectorAll('a[href^="#"]').forEach(link=>link.addEventListener("click",event=>{
  const target=document.querySelector(link.getAttribute("href"));
  if(target){event.preventDefault();target.scrollIntoView({behavior:"smooth",block:"start"});}
}));
