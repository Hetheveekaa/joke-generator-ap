const jokeDiv = document.getElementById("joke");
const btn = document.getElementById("btn");

async function getJoke() {

    const response = await fetch("https://official-joke-api.appspot.com/random_joke");

    const data = await response.json();

    jokeDiv.innerHTML = `
        <p>${data.setup}</p>
        <p><b>${data.punchline}</b></p>
    `;
}

btn.addEventListener("click", getJoke);

getJoke();