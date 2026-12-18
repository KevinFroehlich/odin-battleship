import { Ship } from "../Ship.js"
import { Gameboard } from "../Gameboard.js"
import { Tile } from "../Tile.js"
import { Player } from "../Player.js"

test('if length and hits are equal the ship is sunk', () => {
    const ship = new Ship(0)
  expect(ship.isSunk()).toBe(true);
});

test('when the Ship gets constructed it gets length equal to the given argument', () => {
    const ship = new Ship(5)
  expect(ship.length).toBe(5);
});

test('if the hit function is used the ships hits increase by the given amount', () => {
    const ship = new Ship(5)
    ship.hit()
  expect(ship.hits).toBe(1);
});



test('when the Gameboard is constructed it is filled with 100 tiles', () => {
    const board = new Gameboard()
  expect(board.tiles.length).toBe(100);
});

test('the tiles in the Gameboard are Tile objects', () => {
    const board = new Gameboard()
  expect(board.tiles[50]).toBeInstanceOf(Tile);
});

test('returns true if no ships are in the way and the move isnt horizontally out of bounds', () => {
    const player = new Player("human", "Kevin")
    const ship = player.shipBox.find((ship) => ship.id = 1)
  expect(player.gameboard.isValidMove(5,5, player.selectedDirection, ship )).toBe(true);
});

test('returns true if no ships are in the way and the move isnt vertically out of bounds', () => {
    const player = new Player("human", "Kevin")
    player.toggleDirection()
    const ship = player.shipBox.find((ship) => ship.id = 1)
  expect(player.gameboard.isValidMove(5,5, player.selectedDirection, ship )).toBe(true);
});

test('returns false if ships are in the way', () => {
    const player = new Player("human", "Kevin")
    player.toggleDirection()
    player.selectedShip = player.shipBox.find((ship) => ship.id = 1)
    const ship = new Ship(5, player, 3)
    player.gameboard.placeShip(5,4,player.selectedDirection, ship)
  expect(player.gameboard.isValidMove(5,2, player.selectedDirection, ship )).toBe(false);
});

test('returns false if the move is vertically out of bounds', () => {
    const player = new Player("human", "Kevin")
    player.toggleDirection()
    const ship = player.shipBox.find((ship) => ship.id = 1)
  expect(player.gameboard.isValidMove(5,7, player.selectedDirection, ship )).toBe(false);
});

test('returns false if the move is horizontally out of bounds', () => {
    const player = new Player("human", "Kevin")
    const ship = player.shipBox.find((ship) => ship.id = 1)
  expect(player.gameboard.isValidMove(7,5, player.selectedDirection, ship )).toBe(false);
});

test('places the ship as the content of the correct tiles horizontally', () => {
    const player = new Player("human", "Kevin")
    const ship = player.shipBox.find((ship) => ship.id = 1)
    player.gameboard.placeShip(5,5,player.selectedDirection, ship)
  expect(player.gameboard.tiles.find((tile) => tile.column === 5 && tile.row === 5).content).toBe(ship);
  expect(player.gameboard.tiles.find((tile) => tile.column === 6 && tile.row === 5).content).toBe(ship);
  expect(player.gameboard.tiles.find((tile) => tile.column === 7 && tile.row === 5).content).toBe(ship);
  expect(player.gameboard.tiles.find((tile) => tile.column === 8 && tile.row === 5).content).toBe(ship);
  expect(player.gameboard.tiles.find((tile) => tile.column === 9 && tile.row === 5).content).toBe(ship);
});

test('places the ship as the content of the correct tiles vertically', () => {
    const player = new Player("human", "Kevin")
    player.toggleDirection()
    const ship = player.shipBox.find((ship) => ship.id = 1)
    player.gameboard.placeShip(5,5, player.selectedDirection, ship )
  expect(player.gameboard.tiles.find((tile) => tile.column === 5 && tile.row === 5).content).toBe(ship);
  expect(player.gameboard.tiles.find((tile) => tile.column === 5 && tile.row === 6).content).toBe(ship);
  expect(player.gameboard.tiles.find((tile) => tile.column === 5 && tile.row === 7).content).toBe(ship);
  expect(player.gameboard.tiles.find((tile) => tile.column === 5 && tile.row === 8).content).toBe(ship);
  expect(player.gameboard.tiles.find((tile) => tile.column === 5 && tile.row === 9).content).toBe(ship);
  
});

test('returns false if a player ship is still on the board', () => {
    const player = new Player("human", "Kevin")
    const ship = player.shipBox.find((ship) => ship.id = 1)
    player.gameboard.placeShip(5,5,player.selectedDirection, ship)
    
  expect(player.hasLost()).toBe(false);
});

test('returns true if no player ship is on the board', () => {
    const player = new Player("human", "Kevin")
    
  expect(player.hasLost()).toBe(true);
});

test('increments the targets hit property if a ship is hit', () => {
    const player = new Player("human", "Kevin")
    const computer = new Player("computer")
    const ship = player.shipBox.find((ship) => ship.id = 1)
    player.gameboard.placeShip(5,5,player.selectedDirection, ship)
    player.gameboard.receiveAttack(5,5, computer)
  expect(ship.hits).toBe(1);
});

test('changes the targeted tiles marked property to true if no ship is hit', () => {
    const player = new Player("human", "Kevin")
    const computer = new Player("computer")
    const tile = player.gameboard.tiles.find((tile) => tile.column === 5 && tile.row === 5)
    player.gameboard.receiveAttack(5,5, computer)
  expect(tile.marked).toBe(true);
});

test('returns an array with all the marked tile objects', () => {
    const player = new Player("human", "Kevin")
    const tile1 = player.gameboard.tiles.find((tile) => tile.row === 5 && tile.column === 5)
    tile1.marked = true
    const tile2 = player.gameboard.tiles.find((tile) => tile.row === 5 && tile.column === 6)
    tile2.marked = true
  expect(player.getHitTiles()).toEqual([tile1,tile2]);
});

test('returns an array with all the marked tile objects that contain a ship object ', () => {
    const player = new Player("human", "Kevin")
    const computer = new Player("computer")
    const ship = player.shipBox.find((ship) => ship.id = 1)
    player.toggleDirection()

    player.gameboard.placeShip(5,5,player.selectedDirection, ship)
    player.gameboard.receiveAttack(5,5, computer)
    player.gameboard.receiveAttack(5,6, computer)

    const tile1 = player.gameboard.tiles.find((tile) => tile.column === 5 && tile.row === 5)
    const tile2 = player.gameboard.tiles.find((tile) => tile.column === 5 && tile.row === 6)
    

  expect(player.getHitShipTiles()).toEqual([tile1,tile2]);
});