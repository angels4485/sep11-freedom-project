//  const button = document.getElementById("play-button");

//     button.addEventListener("click", async () => {
    
//         await Tone.start();
       
//         const synth = new Tone.Synth().toDestination();

//         const feedbackDelay = new Tone.FeedbackDelay("8n", 0.5).toDestination();
//         synth.connect(feedbackDelay);
    
        
        
//         synth.triggerAttackRelease("C4", "8n");
//     });
  
//     const synth = new Tone.Synth().toDestination();

// // Flag to stop the note from stuttering if you hold the spacebar down
// let isPlaying = false;

// window.addEventListener("keydown", async (event) => {
//   // 1. Start Tone.js on the first press
//   await Tone.start();

//   // 2. Check if the key pressed is the Spacebar
//   if (event.code === "Space" && !isPlaying) {
//     isPlaying = true;
    
//     // 3. Attack: Hold the note down
//     synth.triggerAttack("C4");
//   }
// });

// window.addEventListener("keyup", (event) => {
//   // 4. Check if the key released is the Spacebar
//   if (event.code === "Space") {
//     isPlaying = false;
    
//     // 5. Release: Let the note go
//     synth.triggerRelease();
//   }
// });
  
// November 21, 2026

//take button id
const playBtn = document.getElementById("play-button")
//synth - the ".toDestination" is in the effect
const synth = new Tone.Synth()

  // effects
// const feedbackDelay = new Tone.FeedbackDelay("8n","0.5");
// synth.connect(feedbackDelay);
// feedbackDelay.toDestination();
synth.toDestination(); //comment this out if youre gonna use the effects above



// playBtn.addEventListener("click", () =>{

//   if(Tone.context.state != "running"){
//     Tone.start();
//   }
//   synth.triggerAttackRelease("C4","8n");

// });


  // 12/06/26
// melody

const notes = ["E4","E4","B4","B4","C#5","C#5", "B4", null ,"A4","A4","G#4","G#4","F#4","F#4","E4", null,"B4","B4","A4","A4","G#4","G#4","F#4",null,"B4","B4","A4","A4","G#4","G#4","F#4",null,"E4","E4","B4","B4","C#5","C#5", "B4", null ,"A4","A4","G#4","G#4","F#4","F#4","E4", ]

const melody = new Tone.Sequence((time, note) => {
  if (note) {
    synth.triggerAttackRelease(note, "8n", time);
  }
}, notes, "4n");

melody.loop = false;


playBtn.addEventListener("click", async () => {
  if (Tone.context.state !== "running") {
    await Tone.start();
  }

    // Set the tempo to 100 BPM
Tone.Transport.bpm.value = 100;



Tone.Transport.stop();
Tone.Transport.position = 0;

  // Start the sequence and the global Transport clock
melody.start(0);
Tone.Transport.start();
});

