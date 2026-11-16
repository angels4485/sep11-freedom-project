# Entry 1
##### 11/15/26

## My tool
For my freedom project this year I have decided to create a sort of music game in which the user will go around chasing music notes in order to create chords and melodies. The tool I've chosen in order to create this game is Tone.JS, a tool that allows you to create sounds and melodies using JavaScript.

## How I chose my tool.
Before choosing my tool I brainstormed ideas on what I wanted to create and then I figured that the best choice would a tool that allowed me to play different notes while also being interactive.

When I considered the choices given to me I noticed they were very limited and they didn't really do what I wanted them to, so I decided to look for tools outside of the ones given to me, and I bumped into Tone.JS. I saw that with this tool you could write code that would allow a certain action to play a sound (such as pressing a key or clicking a button). After seeing that Tone.JS would be ideal I began to use JSbin to see how Tone.JS works and how many things it would allow me to do.

## Tinkering
Using JSbin, I tried playing different notes for different intervals of time, playing different notes together to see if they would make a chord, and adding effects to the sound such as reverb and delay.

In the code below, after creating a variable that contains a button (the button is in html) the code uses an arrow function to play a sound with delay after the button is clicked. The code `const synth = new Tone.Synth().toDestination();` creates a sort of virtual instrument that can play sound, right below it is the effect that it will have and under it there's `synth.triggerAttackRelease("C4", "8n");`, which determines what note will play and for how long.

```js
const button = document.getElementById("play-button");

    button.addEventListener("click", async () => {
    
        await Tone.start();
       
        const synth = new Tone.Synth().toDestination();

        const feedbackDelay = new Tone.FeedbackDelay("8n", 0.5).toDestination();
        synth.connect(feedbackDelay);
    
        
        
        synth.triggerAttackRelease("C4", "8n");
    });

```

## How I wil use Tone.JS
Now that I know I'm going to use Tone.JS, I'm planning on using it to create different notes that the user will have to chase. On the screen the user might see dots or musical notes which they will have to catch using a car and once they do that the note will play. If the user completes the task they chose to do, my partner and I decided that there will be a screen showing the inside of the car playing a song.

## EDP

As of now I'm between steps one and two of the EDP, defining the problem and researching the problem. I already know how I want to use my tool but I'm sure there's gonna be other ways in which I could use Tone.JS, and I still need to do more research to see how much more I can use Tone.JS, and what other tools I can use along with it.

## Skills

* I've been very open minded when it comes to what I'll do, and how I will do it so I believe that's a skill I gained as I tinkered with my tool.
* I've also been able to think about what I want to do even when I don't have my computer, or when im doing something else. Let's say I'm on my way to a game or on my way to practice, I can still brainstorm some things that I want to do regarding this project, and others!





[Next](entry02.md)

[Home](../README.md)