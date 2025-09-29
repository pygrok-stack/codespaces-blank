const scenes = {
  start: {
    title: "Wake Up to Adventure",
    text: "You find a shimmering map with two paths: the Whispering Forest or the Secret Shore.",
    img: "assets/scene_start.png",
    choices: [
      { label: "Head into the Whispering Forest 🌲", goto: "forest" },
      { label: "Walk toward the Secret Shore 🏝️", goto: "beach" }
    ]
  },
  forest: {
    title: "Whispering Forest",
    text: "The trees murmur warnings. A glow pulses from a nearby cave. Investigate?",
    img: "assets/scene_forest.png",
    choices: [
      { label: "Explore the cave 🔦", goto: "cave" },
      { label: "Backtrack to try another route ⤴️", goto: "beach" }
    ]
  },
  beach: {
    title: "Secret Shore",
    text: "Shells hum like tiny speakers. An old boat sways at the pier.",
    img: "assets/scene_beach.png",
    choices: [
      { label: "Climb into the boat 🚣", goto: "boat" },
      { label: "Backtrack to try another route ⤴️", goto: "forest" }
    ]
  },
  cave: {
    title: "Echoing Cave",
    text: "Your voice returns with words you never spoke. A rune‑door asks for a password.",
    img: "assets/my_glowing_cave.png",
    choices: [
      { label: "Decipher the rune 🗝️", goto: "end_good" },
      { label: "Sprint outside 😱", goto: "end_bad" }
    ]
  },
  boat: {
    title: "The Whisper‑Boat",
    text: "The hull sings an ancient melody. On the horizon: an island glowing gold.",
    img: "assets/scene_boat.png",
    choices: [
      { label: "Sail to the island 🌅", goto: "end_good" },
      { label: "Return to shore 🏖️", goto: "beach" }
    ]
  },
  end_good: {
    title: "Dawn’s Treasure ✨",
    text: "You solve the riddle and find a treasure: courage for the next quest.",
    img: "assets/scene_treasure.png",
    choices: [
      { label: "Restart and craft a new ending ↻", goto: "start" }
    ]
  },
  end_bad: {
    title: "Strategic Retreat 😅",
    text: "Not every hero wins the first time. You return with experience—and fresh ideas.",
    img: "assets/scene_retreat.png",
    choices: [
      { label: "Try again ↻", goto: "start" }
    ]
  }
};

const titleEl = document.getElementById("scene-title");
const textEl = document.getElementById("scene-text");
const imgEl = document.getElementById("scene-image");
const choicesEl = document.getElementById("choices");


function setScene(key) {
  const sc = scenes[key];
  if (!sc) return;

  titleEl.textContent = sc.title;
  textEl.textContent = sc.text;
  imgEl.src = sc.img;

  // clear previous choices
  choicesEl.innerHTML = "";

  // render new choices
  sc.choices.forEach(ch => {
    const btn = document.createElement("button");
    btn.textContent = ch.label;
    btn.addEventListener("click", () => setScene(ch.goto));
    choicesEl.appendChild(btn);
  });

}

setScene("start");