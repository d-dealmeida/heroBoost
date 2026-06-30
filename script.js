// Function to generate a random number between 0 and num - 1
function randomNumber (num){
    // Gets # from 0 -> num - 1
    return Math.floor(Math.random() * num);
}

/*const heroFactory = (hero, power, image, message) => {
  return {
    hero: hero,
    power: power,
    image: image,
    message: message,
    logHero() {
    console.log(`Your Hero is: ${this.hero}`);
    console.log(`Your Power: ${this.power}`);
    console.log(`Image: ${this.image}`);
    console.log(`Your hero spoke: ${this.message}`);
  }
}; */

// Array of hero objects
const heroes = [
  {
    hero: "Superman",
    power: "Super strength, flight, invulnerability, heat vision",
    image: "https://en.wikipedia.org/wiki/Superman_%28comic_book%29#/media/File:Cover_of_Superman_Comic_1st_Edition_-_Summer_1939.jpg",
    message: "Save the day. Start by making your bed."
  },
  {
    hero: "Batman",
    power: "Genius-level intellect, martial arts skills, detective skills, wealth",
    image: "https://upload.wikimedia.org/wikipedia/en/8/83/Batman_Detective_Comics_1000_Variant.jpg",
    message: "Smile. It's cheaper than another Bat-gadget."
  },
  {
    hero: "Wonder Woman",
    power: "Super strength, agility, combat skills, healing",
    image: "https://upload.wikimedia.org/wikipedia/en/2/2d/Wonder_Woman_%28circa_2022%29.png",
    message: "Truth time: You're braver than you think."
  },
  {
    hero: "Flash",
    power: "Super speed, agility, reflexes, time travel",
    image: "https://en.wikipedia.org/wiki/Barry_Allen#/media/File:Flash_(Barry_Allen).png",
    message: "Race your chores. Ready... GO!"
  },
  {
    hero: "Green Lantern",
    power: "Ability to create energy constructs, flight, superhuman strength",
    image: "https://en.wikipedia.org/wiki/John_Stewart_%28character%29#/media/File:Green_Lantern_(John_Stewart).png",
    message: "Imagine you can do it. That's step one!"
  },
  {
    hero: "Aquaman",
    power: "Super strength, aquatic abilities, telepathy with marine life",
    image: "https://en.wikipedia.org/wiki/Aquaman#/media/File:Aquaman_Rebirth_1.png",
    message: "No fish jokes today... okay, maybe one."
  },
  {
    hero: "Martian Manhunter",
    power: "Shape-shifting, telepathy, super strength, intangibility",
    image: "https://en.wikipedia.org/wiki/Martian_Manhunter#/media/File:Martian_Manhunter_Alex_Ross.png",
    message: "It's okay to feel like the odd one out. Aliens do it all the time."
  },
  {
    hero: "Black Widow",
    power: "Expert martial artist, skilled marksman, espionage skills",
    image: "https://cdn.marvel.com/content/2x/011blw_com_cut_dsk_01_0.webp",
    message: "Your secret mission: Make someone smile."
  },
  {
    hero: "Gamora",
    power: "Superhuman strength, agility, and durability, skilled hand-to-hand combatant",
    image: "https://en.wikipedia.org/wiki/Gamora#/media/File:Gamora-cover.jpg",
    message: "Don't fight your siblings... unless it's over the last cookie. (Actually, don't.)"
  }
];

// Function to generate a random hero and display its details
function generateHero() {
  let heroIndex = randomNumber(heroes.length);
  let selectedHero = heroes[heroIndex];
  console.log(`Your Hero is: ${selectedHero.hero}`);
  console.log(`Your Power: ${selectedHero.power}`);
  console.log(`Image: ${selectedHero.image}`);
  console.log(`Your hero spoke: ${selectedHero.message}`);
}

// Display a hero when the page first loads
generateHero();