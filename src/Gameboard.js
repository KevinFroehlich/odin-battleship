import { Tile } from "./Tile.js"
class Gameboard {
    constructor() {
        this.tiles = []
        this.createTiles()
    }

    placeShip = (x,y, direction, ship) => {
            if(this.isValidMove(x,y, direction, ship)){
                if(direction === "horizontal") {
                    this.placeHorizontally(x, y, ship)
                } else {
                    this.placeVertically(x, y, ship)
                }
            } else {
                alert("Invalid Placement")
            }
    }

    allShipsSunk = (activePlayer) => {
        const playerShips = this.tiles.filter((tile) => tile.content && tile.content.owner === activePlayer )
        if(playerShips.length === 0) {
            return true
        }
        return false
    }
    hitsEnemyShip = (tile, activePlayer) => {
        if(tile.content && tile.content.owner !== activePlayer) {
            return true
        } 
        return false
    }

    hitsEmptyTile = (tile) => {
        if(!tile.content) {
            return true
        }
        return false
    }
    receiveAttack = (x, y, activePlayer) => {
        const tile = this.tiles.find((tile) => tile.column === x && tile.row === y )
        if(this.hitsEnemyShip(tile, activePlayer)) {
            tile.content.hit()
            tile.marked = true
        } else if(this.hitsEmptyTile(tile)) {
            tile.marked = true
        } 
    }
    createTiles = () => {
        for(let column = 1; column <= 10; column++ ) {
            for(let row = 1; row <= 10; row++ ) {
                this.tiles.push(new Tile(column, row))
            }
        }
    }

    isValidMove = (x,y, direction,ship) => {
        if(direction === "horizontal") {
            return this.scoutHorizontally(x, y, ship)
        } else {
            return this.scoutVertically(x, y, ship)
        }
    }
    scoutHorizontally = ( x, y, ship) => {
        for(let areaRow = y - 1; areaRow <= y + 1; areaRow++){
            if(areaRow < 1 || areaRow > 10) {
                continue
            }
            for(let column = x -1; column < (x + ship.length + 1); column++ ) {
                if(column < 1 && column === x - 1 || column > 10 && column === x + ship.length + 1) {
                continue
                }
                const tile = this.tiles.find((tile) => tile.column === column && tile.row === areaRow )
                    
                if ((!tile && areaRow === y) || tile && tile.content) {
                        return false
                }
            }}
            return true
    }
    scoutVertically = (x, y, ship) => {
        for(let areaColumn = x - 1; areaColumn <= x + 1; areaColumn++){
            if(areaColumn < 1 || areaColumn > 10) {
                continue
            }
            for(let row = y - 1; row < (y + ship.length + 1); row++ ) {
                if(row < 1 && row === (y - 1) || row > 10 && row === (y + ship.length + 1)) {
                    continue
                }
                const tile = this.tiles.find((tile) =>  tile.column === areaColumn && tile.row === row )

                if ((!tile && areaColumn === x) || tile && tile.content) {
                        return false
                }
            }
        }
            return true
    }

    placeHorizontally = (x, y, ship) => {
        for(let column = x; column < (x + ship.length); column++ ) {
                        const tile = this.tiles.find((tile) =>  tile.column === column && tile.row === y )
                        tile.content = ship
                    
                    }
    }

    placeVertically = (x, y, ship) => {
         for(let row = y; row < (y + ship.length); row++ ) {
                        const tile = this.tiles.find((tile) =>  tile.column === x && tile.row === row )
                        tile.content = ship
                    
                    }
    }
}


export { Gameboard }