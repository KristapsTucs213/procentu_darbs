const button = document.getElementById("newJokeBtn");
const setupEl= document.getElementById("setups");
const punchEl = document.getElementById("punchlines");
const cardEl = document.getElementById("card");
const loading = document.getElementById("loading");
button.addEventListener("click", loadJoke);

async function loadJoke() {
  cardEl.classList.add('hidden');

  try {
    loading.innerHTML = "Loading...";
    const response = await fetch('https://v2.jokeapi.dev/joke/Any?type=twopart');
    if (!response.ok){
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    loading.innerHTML = "Done!";

    setupEl.innerHTML = data.setup;
    punchEl.innerHTML = data.delivery;
    cardEl.classList.remove('hidden');

  } catch (err) {
    console.error(err);
    '❗️ Something went wrong. Please try again.';
  }
}

// btn.addEventListener('submit', loadJoke());
