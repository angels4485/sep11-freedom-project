# Tool Learning Log

## Tool: **Tone.Js**

## Project: **Music Game**

---

### 10/25/26:
* I used Jsbin to tinker with my tool by trying to create notes and chords using code I found online. I tried changing what notes and chords the code would create and for how long these would play. I was actually having fun trying to create chords, play fifths, and I tried to create a small melody where I was able to play the ntoes but I wasn't very successful at playing each note at the correct timing or the correct amount of times.

* I wonder if I can use functions to play a melody or repeat a melody, sound, or a whole song.
  
  

### 11/3/26:
* First I installed Tone.Js into my freedom project file in my ide, then i tried to paste some code to see if it worked but my changes to the code wouldn't load unto the browser so i decided to use jsbin. In the process i learned how some of tone.js works, such as how it plays a note and how you can assign a trigger that would make the note play (like pressing a key or clicking a button). i also learned that you can add effects like delay using synth.connect(). For instance you could type await Tone.start(); to start the process of creating sound, which uses variables (with other things that i still need to learn what they are and how they are called), and then type the code to add delay, reverb etc, and then you would use synth.connect(var) (Inside synth.connect you'd put the name of a variable which holds the effect) to connect that effect to the note that you want to play, which you would type the code for right under synth.connect(var).

After I finished tinkering with tone.js in jsbin, i wanted to try if it all worked in codespaces so I tried some things and found that i had to "force" the page to reload (ctrl + shift + r) in order for the changes to load. Once done I saw that the code worked perfectly.


11/21/26
Today I watched three short videos to get started, and as I watched I tried to code along. In the videos I didn't see anything that I hadn't seen yet for the most part, but coding along really helped me understand the code better than I did before.

While I tinkered I took these notes:
![alt text](image.png)




<!-- 
* Links you used today (websites, videos, etc)
* Things you tried, progress you made, etc
* Challenges, a-ha moments, etc
* Questions you still have
* What you're going to try next
-->

12/06/26

Today I learned how to create melodies!

It wasn't too hard but I have to repeat a lot of code, at least for now. So far what I did was create an array with different notes in a certain order which would give me a melody. Afterwards I can simply start the sound as usual. However, I have to add a couple new lines of code in order to allow the melody to repeat  whenever a conditon (like clicking a button) is met, but so that it doesn't play forever.
```js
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
```

* `Tone.Transport.bpm.value = 100;` allows me to set a "pace" or rythm for the melody. And the code right under it is responsible for allowing the melody to repeat, and stopping it from playing infinitely.

