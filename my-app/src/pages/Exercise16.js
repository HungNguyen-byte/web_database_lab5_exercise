import React from "react";
import ErrorBoundary from "../components/ErrorBoundary";
import BuggyComponent from "../components/BuggyComponent";

function Exercise16() {
    return (
        <div>
            <h1>Exercise 16: Error Boundary Demo</h1>
            <ErrorBoundary>
                <BuggyComponent />
            </ErrorBoundary>
        </div>
    );
}

export default Exercise16;
