



const GameOver = ({ winner, ResetGame }) => {

    return (

        <div id="game-over">
            <h2>Gamer over</h2>
            <p>{winner ? winner : "Draw"}</p>
            <button onClick={ResetGame}>Rematch</button>
        </div>

    )

}

export default GameOver