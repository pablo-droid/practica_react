import { useState } from 'react';

export const Counter = ({value = 5, min = Number.NEGATIVE_INFINITY, max = Number.POSITIVE_INFINITY, inc = 1}) => {
    const [counter, setCounter] = useState(value);

    const handleIncrement = () => {
        const newCount = counter + inc;
        setCounter(Math.min(newCount, max));
    };

    const handleDecrement = () => {
        const newCount = counter - inc;
        setCounter(Math.max(newCount, min));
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