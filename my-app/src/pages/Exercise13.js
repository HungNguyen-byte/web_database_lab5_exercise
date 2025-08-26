// src/pages/Exercise13.js
import React from "react";
import DataLoader from "../components/DataLoader";

function Exercise13() {
    return (
        <div>
            <h1>Exercise 13</h1>
            <DataLoader
                render={({ data, loading, error }) => {
                    if (loading) return <p>Loading...</p>;
                    if (error) return <p style={{ color: "red" }}>Error: {error}</p>;
                    return (
                        <div>
                            <h2>{data.title}</h2>
                            <p>{data.body}</p>
                        </div>
                    );
                }}
            />
        </div>
    );
}

export default Exercise13;
