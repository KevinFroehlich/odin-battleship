import { ShootShipsPage } from "./ShootShipsPage.js"
import { prepareAiBoard } from "./prepareAiBoard.js"


function PlaceShipsPage(humanPlayer, computerPlayer) {

    const contentContainer = document.querySelector("#content")
    contentContainer.innerHTML = ""
    const shipContainer = document.createElement("div")
    shipContainer.id = "ship-container"
    const boardContainer = document.createElement("div")
    boardContainer.classList.add("board-container")


    const buildShiplist = (humanPlayer, shipContainer, contentContainer) => {
        shipContainer.innerHTML = ""
        shipContainer.textContent = `Direction: ${humanPlayer.selectedDirection}`
        humanPlayer.shipBox.forEach((ship) => {
            const shipBody = document.createElement("div")
            shipBody.classList.add("ship-body")
            if(ship === humanPlayer.selectedShip) {
                shipBody.classList.add("selected")
            }
            shipBody.id = `${ship.id}`
            shipBody.addEventListener("click", (e) => {
                if(humanPlayer.selectedShip && humanPlayer.selectedShip.id === Number(e.currentTarget.id)){
                    humanPlayer.deselectShip()
                    e.currentTarget.classList.remove("selected")
                   
                } else {
                    humanPlayer.selectShip(Number(e.currentTarget.id))

                    selectTile(e.currentTarget)
                    
                    
                }
            })
            for(let i = 1; i <= ship.length; i++) {
                const healthPoint = document.createElement("div")
                healthPoint.classList.add("ship-health-point")
                shipBody.append(healthPoint)
            }
            shipContainer.append(shipBody)
            
        })
        contentContainer.prepend(shipContainer)
    }
 
    const  buildGameboard = (humanPlayer, boardContainer, contentContainer) => {
        boardContainer.innerHTML = ""
        humanPlayer.gameboard.tiles.forEach((tile) => {
            const cell = document.createElement("div")
            cell.dataset["column"] = tile.column
            cell.dataset["row"] = tile.row
            cell.classList.add("tile")
            if(tile.content) {
                cell.classList.add("ship-tile")
            }

            if(tile.marked) {
                cell.classList.add("marked-tile")
            }
            cell.addEventListener("click", (e) => {
                humanPlayer.selectPlacement(Number(e.target.dataset.column), Number(e.target.dataset.row))
                PlaceShipsPage(humanPlayer, computerPlayer)
            })
            cell.addEventListener("contextmenu", (e) => {
                e.preventDefault()
                if(humanPlayer.selectedShip){
                    humanPlayer.toggleDirection()
                    PlaceShipsPage(humanPlayer, computerPlayer)
                }
            })
            boardContainer.append(cell)
        
        })
        contentContainer.append(boardContainer)
    }

let selectedTile = null;

function selectTile(tile) {
    if (selectedTile) {
        selectedTile.classList.remove("selected");
    }

    tile.classList.add("selected");
    selectedTile = tile;
}
    buildShiplist(humanPlayer, shipContainer, contentContainer)
    buildGameboard(humanPlayer, boardContainer, contentContainer)
    if(humanPlayer.shipBox.length === 0) {
        prepareAiBoard(computerPlayer)
        ShootShipsPage(humanPlayer, computerPlayer, contentContainer)
    }
}

export { PlaceShipsPage }