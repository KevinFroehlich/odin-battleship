import { Ship } from "./Ship.js"
import { Gameboard } from "./Gameboard.js"

class Player {
    constructor(type,name = "AI") {
        this.type = type
        this.name = name
        this.gameboard = new Gameboard
        this.shipBox = [new Ship(5,this, 1), new Ship(4, this, 2), new Ship(3, this, 3), new Ship(3, this, 4), new Ship(2, this, 5)]
        this.selectedShip
        this.selectedDirection = "horizontal"
    }
    selectShip = (id) => {
        const ship = this.shipBox.find((ship) => ship.id === id)
        this.selectedShip = ship
    }

    toggleDirection = () => {
        if(this.selectedDirection === "horizontal") {
            this.selectedDirection = "vertical"
        } else {
            this.selectedDirection = "horizontal"
        }
    }

    selectPlacement = (x, y) => {
        const tile = this.gameboard.tiles.find((tile) => tile.column === x && tile.row === y)
        if(this.selectedShip && this.gameboard.isValidMove(tile.column, tile.row, this.selectedDirection, this.selectedShip)){
            this.gameboard.placeShip(tile.column, tile.row, this.selectedDirection, this.selectedShip)
            this.removeSelectedFromShipBox()
            this.deselectShip()
        }
    }

    removeSelectedFromShipBox = () => {
        this.shipBox = this.shipBox.filter((ship) => ship !== this.selectedShip)
    }

    deselectShip = () => {
        this.selectedShip = undefined
    }
    isValidTarget = (tile) => {
        if(tile.marked) {
            return false
        }
        return true
    }
    selectAttackTarget = ( tile, computerPlayer ) => {
            computerPlayer.gameboard.receiveAttack(tile)
    }

    getHitShipTiles = () => {
        const hitShipTiles = this.gameboard.tiles.filter((tile) => tile.marked && tile.content)
        return hitShipTiles
    }

    getHitTiles = () => {
        const hitTiles = this.gameboard.tiles.filter((tile) => tile.marked && !tile.content)
        return hitTiles
    }

    hasLost = () => {
        return this.gameboard.allShipsSunk(this)
    }
    getComputerTarget = (humanPlayer) =>  {
        let column
        let row
        let tile
         do {
         column = this.randomNumber(1,10)
         row = this.randomNumber(1,10)
        tile = humanPlayer.gameboard.tiles.find((tile) => tile.column === column && tile.row === row)
        } while(!this.isValidTarget(tile))
        return tile
    }
     randomNumber = (min, max) => {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

 }

 export { Player }

