import { Tile } from "./Tile.js"
class Gameboard {
    constructor() {
        this.tiles = []
        this.createTiles()
        this.placeShip = (x,y, direction, ship) => {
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
         for(let column = x; column < (x + ship.length); column++ ) {
                const tile = this.tiles.find((tile) => tile.column === column && tile.row === y )
                
               if (!tile || tile.content !== undefined ) {
                    return false
               }
        }
        return true
    }
    scoutVertically = (x, y, ship) => {
        
         for(let row = y; row < (y + ship.length); row++ ) {
                const tile = this.tiles.find((tile) =>  tile.column === x && tile.row === row )
                console.log(tile)
               if (!tile || tile.content !== undefined ) {
                    return false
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