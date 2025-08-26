import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Exercise13 from "./pages/Exercise13";
import Exercise14 from "./pages/Exercise14";
import Exercise15 from "./pages/Exercise15";
import Exercise16 from "./pages/Exercise16";
import Exercise17 from "./pages/Exercise17";
import Exercise18 from "./pages/Exercise18";
import Exercise19 from "./pages/Exercise19";

function App() {
  return (
    <Router>
      <nav>
        <Link to="/Exercise13">Exercise 13: Render Props for Data Fetching</Link> |{" "}
        <Link to="/Exercise14">Exercise 14: Complex State Management with useReducer</Link> |{" "}
        <Link to="/Exercise15">Exercise 15: Optimizing a List with React.memo and useCallback</Link> |{" "}
        <Link to="/Exercise16">Exercise 16: Implementing an Error Boundary</Link> |{" "}
        <Link to="/Exercise17">Exercise 17: Modal with Portals</Link> |{" "}
        <Link to="/Exercise18">Exercise 18: Advanced State Management</Link> |{" "}
        <Link to="/Exercise19">Exercise 19: Login Form</Link>
      </nav>

      <Routes>
        <Route path="/Exercise13" element={<Exercise13 />} />
        <Route path="/Exercise14" element={<Exercise14 />} />
        <Route path="/Exercise15" element={<Exercise15 />} />
        <Route path="/Exercise16" element={<Exercise16 />} />
        <Route path="/Exercise17" element={<Exercise17 />} />
        <Route path="/Exercise18" element={<Exercise18 />} />
        <Route path="/Exercise19" element={<Exercise19 />} />
      </Routes>
    </Router>
  );
}
export default App;
