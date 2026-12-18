

function ShootShipsPage(humanPlayer, computerPlayer, contentContainer) {
    contentContainer.innerHTML = ""
    const playerBoardh1 = document.createElement("h1")
    playerBoardh1.textContent = `${humanPlayer.name}'s Board`
    const computerBoardH1 = document.createElement("h1")
    computerBoardH1.textContent = "Computer Board"
    const computerBoardContainer = document.createElement("div")
    computerBoardContainer.classList.add("board-container")

    const humanBoardContainer = document.createElement("div")
    humanBoardContainer.classList.add("board-container")
    contentContainer.append(humanBoardContainer, computerBoardContainer, computerBoardH1)
    contentContainer.prepend(playerBoardh1)

    const  buildHumanGameboard = (humanPlayer, humanBoardContainer) => {
        humanBoardContainer.innerHTML = ""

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
   
            humanBoardContainer.append(cell)
        
        })
    }

    const buildComputerGameboard = (computerPlayer, humanPlayer, computerBoardContainer) => {
            computerBoardContainer.innerHTML = ""
            computerPlayer.gameboard.tiles.forEach((tile) => {
            const cell = document.createElement("div")
            cell.dataset["column"] = tile.column
            cell.dataset["row"] = tile.row
            cell.classList.add("tile")
            if(tile.content) {
                cell.classList.add("computer-ship-tile")
            }

            if(tile.marked) {
                cell.classList.add("marked-tile")
            }
            cell.addEventListener("click", (e) => {
                const ctile = computerPlayer.gameboard.tiles.find((ctile) => ctile.column === Number(e.target.dataset.column) && Number(ctile.row === Number(e.target.dataset.row)))
                if(humanPlayer.isValidTarget(ctile)) {
                    humanPlayer.selectAttackTarget(ctile, computerPlayer)
                    if(computerPlayer.type === "computer") {
                       const target = computerPlayer.getComputerTarget(humanPlayer)
                       computerPlayer.selectAttackTarget(target, humanPlayer) 
                    }
                    ShootShipsPage(humanPlayer, computerPlayer, contentContainer)
                                                                                                                                                                  

                } else {
                    alert("Invalid Target")
                }
            })
            computerBoardContainer.append(cell)
        
        })
    }
    buildHumanGameboard(humanPlayer, humanBoardContainer)
    buildComputerGameboard(computerPlayer, humanPlayer, computerBoardContainer)
    if(humanPlayer.gameboard.allShipsSunk() || computerPlayer.gameboard.allShipsSunk()) {
        const ngButton = document.createElement("button")
        ngButton.textContent = "Start new Game"
        ngButton.addEventListener("click", () => {
            window.location.reload()
        } )
        contentContainer.prepend(ngButton)
    }
    if(humanPlayer.gameboard.allShipsSunk()) {
        alert("Computer won the game!")
    } else if(computerPlayer.gameboard.allShipsSunk()) {
        alert("Human Player won the game!")
    }

}

export { ShootShipsPage }