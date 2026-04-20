










import { useState } from "react"
import Player from "./Components/Player"
import GameBoard from "./Components/Gameboard"
import Log from "./Components/Log"
import { WINNING_COMBINATIONS } from "./winning-combinations"
import GameOver from "./Components/GameOver"




const initialGameBoard = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

const Checkplayer = (events) => {

  let whoIsActive = "X"
  if (events.length != 0 && events[0].symbol === "X")
    whoIsActive = "O"
  return whoIsActive

}

const CheckWinner = (gameBoard, WINNING_COMBINATIONS, playerName) => {

  let winner

  for (const combination of WINNING_COMBINATIONS) {

    const fristSquare = gameBoard[combination[0].row][combination[0].column];
    const secondSquare = gameBoard[combination[1].row][combination[1].column];
    const thridSquare = gameBoard[combination[2].row][combination[2].column];

    if (
      fristSquare &&
      fristSquare === secondSquare &&
      fristSquare === thridSquare
    )
      winner = playerName[fristSquare]

  }

  return winner

}

const BoardBuilding = (events) => {

  const gameBoard = [...initialGameBoard.map(row => [...row])]

  for (const event of events) {
    const { cordination, symbol } = event
    const { row, column } = cordination
    gameBoard[row][column] = symbol

  }

  return gameBoard

}

function App() {


  const [events, setEvents] = useState([])
  const [playerName, setPlayerName] = useState({ X: "Player1", O: "Player2" })


  const whoIsActive = Checkplayer(events)
  const gameBoard = BoardBuilding(events)
  const winner = CheckWinner(gameBoard, WINNING_COMBINATIONS, playerName)
  const draw = (events.length === 9 && !winner) && true

  const ResetGame = () => {

    setEvents([])

  }

  const SavePlayerName = (sympol, name) => {

    setPlayerName((playerName) => {
      return { ...playerName, [sympol]: name }
    })

  }

  const ActivePlayer = (rowIndex, colIndex) => {

    const whoIsActive = Checkplayer(events)
    setEvents((events) => {
      const updateEvents = [
        { cordination: { row: rowIndex, column: colIndex }, symbol: whoIsActive },
        ...events,
      ]
      return updateEvents
    })

  }

  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player SavePlayerName={SavePlayerName} Name={playerName.X} playerSymbol="X" active={whoIsActive === "X"} />
          <Player SavePlayerName={SavePlayerName} Name={playerName.O} playerSymbol="O" active={whoIsActive === "O"} />
        </ol>
        {(winner || draw) && <GameOver winner={winner} ResetGame={ResetGame} />}
        <GameBoard ActivePlayer={ActivePlayer} gameBoard={gameBoard} />
      </div>
      <Log playerName={playerName} events={events} />
    </main>
  )

}

export default App
