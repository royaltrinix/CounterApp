import { useState } from 'react'
import Button from './Button'


const CounterApp = () => {
    const [counter, setCounter] = useState(0)

    const color = counter < 0 ? "red" : counter > 0 ? "green" : "gray"

    const handleIncrement = () => setCounter(counter + 1)
    const handleDecrement = () => setCounter(counter - 1)
    const handleReset = () => setCounter(0)

    return (
        <div className="app-container">
            <h1 className="title">Counter App</h1>
            <div className="counter-box">
                <p className="counter-value" style={{ color }}>{counter}</p>
                <div className="button-group">
                    <Button label="Increment" onClick={handleIncrement}/>
                    <Button label="Decrement" onClick={handleDecrement}/>
                    <Button label="Reset" onClick={handleReset}/>
                </div>
            </div>
        </div>
    )
}

export default CounterApp
