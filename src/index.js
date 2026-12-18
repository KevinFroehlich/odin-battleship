import { PlaceShipsPage } from "./PlaceShipsPage.js"
import { Player } from "./Player.js"

const contentContainer = document.querySelector("#content")
const nameInput = document.createElement("input")
nameInput.id = "name"
nameInput.type = "text"
nameInput.placeholder = "Enter your Name"
const startGameButton = document.createElement("button")
startGameButton.textContent = "Start Game"
startGameButton.addEventListener("click", () => {
    const humanPlayer = new Player("human", nameInput.value)
    const computerPlayer = new Player("computer")
    PlaceShipsPage(humanPlayer, computerPlayer)
})
contentContainer.append(nameInput, startGameButton)