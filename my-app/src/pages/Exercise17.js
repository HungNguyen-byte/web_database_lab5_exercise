import React, { useState } from "react";
import Modal from "../components/Modal";

function Exercise17() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="App" style={{ padding: "20px" }}>
            <h1>Exercise 17: Modal with Portals</h1>
            <button onClick={() => setIsOpen(true)}>Open Modal</button>

            <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
                <h2>Hello from Modal 🎉</h2>
                <p>This content is rendered using <b>React Portal</b>.</p>
            </Modal>
        </div>
    );
}

export default Exercise17;
