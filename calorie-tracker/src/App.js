import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Components/Header";
import Diary from "./Pages/Diary";
import Stats from "./Pages/Stats";
import Profile from "./Pages/Profile";

const App = () => {
    const [maintenanceCalories, setMaintenanceCalories] = useState(null);

    return (
        <Router>
            <Header />
            <Routes>
                <Route
                    path="/"
                    element={<Diary maintenanceCalories={maintenanceCalories} />}
                />
                <Route path="/stats" element={<Stats />} />
                <Route
                    path="/metrics"
                    element={
                        <Profile setMaintenanceCalories={setMaintenanceCalories} />
                    }
                />
            </Routes>
        </Router>
    );
};

export default App;
