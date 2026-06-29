const verses = [
"Be strong and courageous. Do not be afraid. Joshua 1:9",
"The Lord is my shepherd; I shall not want. Psalm 23:1",
"I can do all things through Christ who strengthens me. Philippians 4:13",
"Trust in the Lord with all your heart. Proverbs 3:5"
];

function newVerse(){
  document.getElementById("verse").textContent =
    verses[Math.floor(Math.random()*verses.length)];
}

let soundOn=false;
let audio;
function toggleSound(){
  soundOn=!soundOn;
  if(soundOn){
    audio=new Audio();
    alert("Ambient sound can be added here.");
  }
}

newVerse();