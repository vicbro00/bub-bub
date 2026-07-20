let hunger = 100;
let happiness = 100;

hunger =
  localStorage.getItem("hunger") !== null
    ? +localStorage.getItem("hunger")
    : hunger;

happiness =
  localStorage.getItem("happiness") !== null
    ? +localStorage.getItem("happiness")
    : happiness;

function checkHappinessFloor() {
  if (hunger > 75 && happiness < 75) happiness = 75;
}

updateStats();

function decreaseHappiness() {
  if (hunger < 50) {
    happiness -= 2;
  } else if (hunger >= 50) {
    happiness--;
  }

  checkHappinessFloor();

  happiness = happiness < 0 ? 0 : happiness;
}

function decreaseHunger() {
  hunger--;

  hunger = hunger < 0 ? 0 : hunger;
}

function updatePetImage() {
  let petImage = document.getElementById("petImg");
  if (happiness > 65) {
    petImage.src = "images/Bub bub happy.png";
  } else if (happiness > 32) {
    petImage.src = "images/Bub bub medium happy.png";
  } else {
    petImage.src = "images/Bub bub sad.png";
  }
}

function updateBarColor(bar, value) {
  if (value > 65) {
    bar.style.backgroundColor = "#4caf50";
  } else if (value > 32) {
    bar.style.backgroundColor = "#c2db34";
  } else {
    bar.style.backgroundColor = "#e02d2d";
  }
}

function updateStats() {
  const hungerStat = document.getElementById("hungerValue");
  const happinessStat = document.getElementById("happinessValue");
  document.getElementById("hungerBar").style.width = hunger + "%";
  document.getElementById("happinessBar").style.width = happiness + "%";

  localStorage.setItem("hunger", hunger);
  localStorage.setItem("happiness", happiness);

  hungerStat.textContent = hunger;
  updateBarColor(document.getElementById("hungerBar"), hunger);
  happinessStat.textContent = happiness;
  updateBarColor(document.getElementById("happinessBar"), happiness);
  updatePetImage();
}

let hungerInterval = setInterval(() => {
  decreaseHappiness();
  decreaseHunger();
  updateStats();
}, 5000);

function feedPet() {
  hunger++;
}

function feedTen() {
  hunger += 10;
}

function playPet() {
  happiness++;
}

let feedBtn = document.querySelectorAll("#feedBtn");
feedBtn.forEach((button) => {
  button.addEventListener("click", () => {
    feedPet();
    checkHappinessFloor();
    if (hunger > 100) {
      hunger = 100;
    }
    updateStats();
  });
});

let feed10 = document.querySelectorAll("#feedTen");
feed10.forEach((button) => {
  button.addEventListener("click", () => {
    feedTen();
    checkHappinessFloor();
    if (hunger > 100) {
      hunger = 100;
    }
    updateStats();
  });
});

let playBtn = document.querySelectorAll("#playBtn");
playBtn.forEach((button) => {
  button.addEventListener("click", () => {
    playPet();

    if (happiness > 100) {
      happiness = 100;
    }
    updateStats();
  });
});
