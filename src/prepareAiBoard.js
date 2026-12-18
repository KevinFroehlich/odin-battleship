function prepareAiBoard(computerPlayer) {
    computerPlayer.shipBox.forEach((ship) => {

        for(let i = 0;i <= randomNumber(0,1);i++ ) {
            computerPlayer.toggleDirection()
        }
        let column;
        let row;

        do {
         column = randomNumber(1,10)
         row = randomNumber(1,10)

        } while(!computerPlayer.gameboard.isValidMove(column, row, computerPlayer.selectedDirection, ship))
      computerPlayer.gameboard.placeShip(column, row, computerPlayer.selectedDirection, ship)
    })

    function randomNumber(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
}

export { prepareAiBoard }