function yesorno() {
    ask_question();
    reveal_fortune();
}

function ask_question() {
    const q = document.getElementById("question").value;
    console.log("Q:", q);
}

function get_fortunes() {
    return [
        "Yes",
        "For sure",
        "Probably not",
        "Unlikely",
        "Ya",
        "Cannot predict now",
        "Prediction: Nah",
        "Uncertain",
        "Wait try that again",
        "IDK",
        "My sources say yes",
        "Uhhh probably",
        "Yeah",
        "No... I doubt it",
        "Sí",
        "Definitely",
        "Definitely not",
        "No way"
    ];
}

function pick_random(list) {
  const i = Math.floor(Math.random() * list.length);
  return list[i];
}

function reveal_fortune() {
    console.log("revealing!")
    const fortunes = get_fortunes();
    const fortune = pick_random(fortunes);
    document.getElementById("fortune").textContent = fortune;
}

function get_fortune() {
    return pick_random(get_fortunes());
  }

function randomfortune() {
    reveal_randomfortune()
}

function reveal_randomfortune() {
    console.log("revealing!")
    const fortunes = get_randomfortunes();
    const fortune = pick_random(fortunes);
    document.getElementById("fortune").textContent = fortune;
}

function get_randomfortunes() {
    return [
        "It is likely you will eat something yummy today",
        "Lucky number: 16",
        "Go outside and touch some grass",
        "Take a risk today",
        "Treat yourself",
        "You will discover a new talent when you least expect it",
        "fI yuo cna rdae tsih ouy wlil vahe godo lcuk for the rset fo het dya!",
        "Trust your gut today",
        "Lucky color: bisque",
        "You may feel hungry in 1 hour",
        "A golden opportunity is coming",
        "Error 404: Fortune not found",
        "Something unexpected will bring you joy this week",
        "Meow meow meow meooow",
        "Make sure to turn off the stove before leaving the house",
        "Your efforts will be rewarded",
        "The snack shack is serving piña coladas today, I would go get some if I were you",
        "Wait, before I give you your fortune, what's your reaction time? Mine is 0.12 seconds. Try to beat that >:)",
        "Lucky letter: O",
        "The crystal ball says... nothing.",
    ];
}
