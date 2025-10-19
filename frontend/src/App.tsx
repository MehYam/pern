import * as React from 'react';
import './App.css';

function App() {
    const [result, setResult] = React.useState('(empty)') ;
    async function test() {
        const res = await fetch('http://localhost:3000');
        const body = await res.text();
        setResult(body);
    }
    return <>
        <button onClick={test}>test</button>
        <h3>result:</h3>
        <div>
            {result}
        </div>
    </>;
}

export default App
