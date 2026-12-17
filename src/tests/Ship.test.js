import { Ship } from "../Ship.js"
import { Gameboard } from "../Gameboard.js"
import { Tile } from "../Tile.js"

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
    ship.hit(2)
  expect(ship.hits).toBe(2);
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
    const board = new Gameboard()
    const ship = new Ship(5)
  expect(board.isValidMove(5,5, "horizontal", ship )).toBe(true);
});

test('returns true if no ships are in the way and the move isnt vertically out of bounds', () => {
    const board = new Gameboard()
    const ship = new Ship(5)
  expect(board.isValidMove(5,5, "vertical", ship )).toBe(true);
});

test.only('returns false if ships are in the way', () => {
    const board = new Gameboard()
    const ship = new Ship(4)
    board.placeShip(5,5, "vertical", ship)
  expect(board.isValidMove(5,2, "vertical", ship )).toBe(false);
});

test('returns false if the move is vertically out of bounds', () => {
    const board = new Gameboard()
    const ship = new Ship(6)
  expect(board.isValidMove(5,5, "vertical", ship )).toBe(false);
});

test('returns false if the move is horizontally out of bounds', () => {
    const board = new Gameboard()
    const ship = new Ship(6)
  expect(board.isValidMove(5,5, "horizontal", ship )).toBe(false);
});

test('places the ship as the content of the correct tiles horizontally', () => {
    const board = new Gameboard()
    const ship = new Ship(5)
    board.placeShip(5,5, "horizontal", ship )
  expect(board.tiles.find((tile) => tile.column === 5 && tile.row === 5).content).toBe(ship);
  expect(board.tiles.find((tile) => tile.column === 6 && tile.row === 5).content).toBe(ship);
  expect(board.tiles.find((tile) => tile.column === 7 && tile.row === 5).content).toBe(ship);
  expect(board.tiles.find((tile) => tile.column === 8 && tile.row === 5).content).toBe(ship);
  expect(board.tiles.find((tile) => tile.column === 9 && tile.row === 5).content).toBe(ship);
});

test('places the ship as the content of the correct tiles vertically', () => {
    const board = new Gameboard()
    const ship = new Ship(5)
    board.placeShip(5,5, "vertical", ship )
  expect(board.tiles.find((tile) => tile.column === 5 && tile.row === 5).content).toBe(ship);
  expect(board.tiles.find((tile) => tile.column === 5 && tile.row === 6).content).toBe(ship);
  expect(board.tiles.find((tile) => tile.column === 5 && tile.row === 7).content).toBe(ship);
  expect(board.tiles.find((tile) => tile.column === 5 && tile.row === 8).content).toBe(ship);
  expect(board.tiles.find((tile) => tile.column === 5 && tile.row === 9).content).toBe(ship);
  
});
