




const Log = ({ events, playerName }) => {

    return (
        <ol id="log">
            {
                events.map((event, key) => (
                    <li key={key}>
                        {playerName[event.symbol]} on {event.cordination.row} {event.cordination.column}
                    </li>
                ))
            }
        </ol>
    )



}
export default Log