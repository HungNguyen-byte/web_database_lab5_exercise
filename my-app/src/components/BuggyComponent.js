import React, { useState } from "react";

function BuggyComponent() {
    const [count, setCount] = useState(0);

    if (count === 5) {
        throw new Error("I crashed!");
    }

    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>Increase</button>
        </div>
    );
}

export default BuggyComponent;
