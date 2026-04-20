









export default function GameBoard({ ActivePlayer, ResetGame, gameBoard }) {




    return (
        <ol id="game-board">
            {
                gameBoard.map((row, rowIndex) => (
                    <li key={rowIndex}>
                        <ol>
                            {
                                row.map((playerSymbol, colIndex) => (
                                    <li key={colIndex}>
                                        <button onClick={() => ActivePlayer(rowIndex, colIndex)} disabled={playerSymbol != null && true} >
                                            {playerSymbol}
                                        </button>
                                    </li>
                                ))
                            }
                        </ol>
                    </li>
                ))
            }
        </ol>
    );
}