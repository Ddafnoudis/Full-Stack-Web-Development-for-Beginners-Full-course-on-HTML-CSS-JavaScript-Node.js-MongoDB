// Initiate the variables (xp, health, gold, currentWeapon)
let xp = 0;
let health = 100;
let gold = 50;
let currentWeapon = 0;
let fighting;
let monsterHealth;

// String value assignment
let inventory = ["stick"];  // This is an array of 1 string
//let inventory = ["stick", "dagger", "sword"] // This is an array of 3 strings

// In order to update an HTML elements use reference of them in JS code
//the "#" is the ccs selector.
// "const" can't be updated later if you assign a variable comparing to the "let"
// const = constant
// button1...monserHealthText are the variables now
const button1 = document.querySelector("#button1");
const button2 = document.querySelector("#button2");
const button3 = document.querySelector("#button3");
const text = document.querySelector("#text");
const xpText = document.querySelector("#xpText");
const healthText = document.querySelector("#healthText");
const goldText = document.querySelector("#goldText");
const monsterStats = document.querySelector("#monsterStats");
const monsterNameText = document.querySelector("#monsterNameText");
const monsterHealthText = document.querySelector("#monsterHealthText");

// Initialize buttons
button1.onclick = goStore;
button2.onclick = goCave;
button3.onclick = fightDragon;

// Create a goStore function where it outputs the message going to store
// to the base council
function goStore() {
    console.log("Going to store.")
}

function goCave(){
    console.log("Going to cave.")
}

function fightDragon(){
    console.log("Fight Dragon.")
}
//test something