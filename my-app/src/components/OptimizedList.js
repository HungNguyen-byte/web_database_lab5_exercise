import React, { useState, useCallback } from "react";
import ListItem from "./ListItem";

export default function OptimizedList() {
    const [items, setItems] = useState([
        { id: 1, text: "Learn React" },
        { id: 2, text: "Practice useReducer" },
        { id: 3, text: "Master useCallback" },
    ]);

    const [count, setCount] = useState(0);

    const handleDeleteItem = useCallback(
        (id) => {
            setItems((prevItems) => prevItems.filter((item) => item.id !== id));
        },
        []
    );

    return (
        <div>
            <h2>Optimized List</h2>
            <button onClick={() => setCount(count + 1)}>Increment Count ({count})</button>

            <ul>
                {items.map((item) => (
                    <ListItem key={item.id} item={item} onDelete={handleDeleteItem} />
                ))}
            </ul>
        </div>
    );
}
