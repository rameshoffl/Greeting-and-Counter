import { useState } from "react"

function Greetings() {
    let [name, setname] = useState("Guest")
    function func(e) {
        setname(e.target.value)
        // setname('')
    }
    function rst(e) {
        setname("Guest")
    }
    return (
        <>
            <div className="greetings d-flex flex-column align-items-center m-5">
                <p className="d-flex text-center display-2">Welcome {name}</p>
                <div className="btn d-flex gap-3">
                    <input className="inp" type="text" onInput={func} value={name} />
                    <button className="btn bg-danger" onClick={rst} >Reset</button>
                </div>
            </div>
        </>
    )
}

export default Greetings