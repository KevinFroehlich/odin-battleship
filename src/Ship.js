class Ship {
    constructor(length, activePlayer, id) {
        this.id = id
        this.owner = activePlayer
        this.length = length
        this.hits = 0
        this.isSunk = () => {
            return this.length === this.hits
        }
        this.hit = () => {
           this.hits++
        }
    }

}

export { Ship }