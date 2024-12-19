// App.jsx
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Components/Header";
import Diary from "./Pages/Diary";
import Stats from "./Pages/Stats";
import Profile from "./Pages/Profile";

const App = () => {
    const [maintenanceCalories, setMaintenanceCalories] = useState(null);
    const [foodData, setFoodData] = useState({
        [new Date().toISOString().split("T")[0]]: [
            { name: "Hillshire Farm Turkey Breast", carbs: 2, fats: 1, protein: 17, calories: 80 },
        ],
    });

    return (
        <Router>
            <Header />
            <Routes>
                <Route
                    path="/"
                    element={
                        <Diary 
                            maintenanceCalories={maintenanceCalories} 
                            foodData={foodData}
                            setFoodData={setFoodData}
                        />
                    }
                />
                <Route 
                    path="/stats" 
                    element={
                        <Stats 
                            maintenanceCalories={maintenanceCalories} 
                            foodData={foodData}
                        />
                    } 
                />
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