class Ship {
    constructor(length) {
        this.length = length
        this.hits = 0
        this.isSunk = () => {
            return this.length === this.hits
        }
        this.hit = (damage) => {
           this.hits = this.hits + damage
        }
    }

}

export { Ship }