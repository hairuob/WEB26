function shake() {
    ask_question();
    animate_shake();
    reveal_fortune();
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
        "My sources say yes"
    ];
}

function roll_die(){
    return pick_random([1, 2, 3, 4, 5, 6]);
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

function ask_question() {
    const q = document.getElementById("question").value;
        if (q.trim() === "") {
        animate_shake();
        document.getElementById("fortune").textContent = "Bro ask a question";
        throw "no question";
        }
    console.log("Q:", q);
}

function animate_shake() {
    const ball = document.getElementById("ball");
    ball.classList.remove("shaking");
    void ball.offsetWidth; 
    ball.classList.add("shaking");
  }
