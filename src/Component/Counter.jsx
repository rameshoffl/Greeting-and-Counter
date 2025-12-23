import { useState } from "react"

function Counter() {
    let [count, setcount] = useState(0)
    if (count < 0) {

    }

    let fn = () => {
        if (count < 1) {
            return;
        }
        else {
            setcount(count - 1)
        }
    }
    return (
        <>
            <div className="counters d-flex flex-column">
                <div className="buttons d-flex gap-3 justify-content-center align-items-center m-3">
                    <button className="btn btn-light" onClick={() => setcount(count + 1)}>Increment</button>
                    <button className="btn btn-secondary" onClick={fn}>Decrement</button>
                    <button className="btn btn-warning" onClick={() => setcount(count = 0)}>Reset</button>
                </div>
                <div className="d-flex justify-content-center align-items-center display-5">{count}</div>
            </div>
        </>
    )
}

export default Counter