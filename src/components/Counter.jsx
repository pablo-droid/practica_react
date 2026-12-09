import { useState } from 'react';

export const Counter = ({value = 5}) => {
    const [counter, setCounter] = useState(value);

    const handleIncrement = () => {
        setCounter(counter + 1);
    };

    const handleDecrement = () => {
        setCounter(counter - 1);
    };

    const handleReset = () => {
        setCounter(0);
    };

    return (
        <>
            <h1>Contador</h1>
            <h2>El valor es: {counter}</h2>
            <button onClick={handleIncrement}>increment</button>
            <button onClick={handleDecrement}>decrement</button>
            <button onClick={handleReset}>reset</button>
        </>
    );
};