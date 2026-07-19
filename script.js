let hunger = 100;
let happiness = 100;

function decreaseHappiness() {
  if (hunger < 50) {
    happiness -= 2;
  } else if (hunger >= 50) {
    happiness--;
  }

  if (happiness < 0) {
    happiness = 0;
  }
}

function decreaseHunger() {
  hunger--;

  if (hunger < 0) {
    hunger = 0;
  }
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

function updateStats() {
  const hungerStat = document.getElementById("hungerValue");
  const happinessStat = document.getElementById("happinessValue");
  hungerStat.textContent = hunger;
  happinessStat.textContent = happiness;
  updatePetImage();
}

let hungerInterval = setInterval(() => {
  decreaseHappiness();
  decreaseHunger();
  updateStats();
}, 1000);

function feedPet() {
  hunger++;
}

function playPet() {
  happiness++;
}

let feedBtn = document.querySelectorAll("#feedBtn");
feedBtn.forEach((button) => {
  button.addEventListener("click", () => {
    feedPet();
    updateStats();
    if (hunger > 100) {
      hunger = 100;
    }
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
