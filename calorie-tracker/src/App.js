// App.jsx
import React, { useState } from "react";  // Importing React and the useState hook for managing state
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"; // Importing React Router components for navigation
import Header from "./Components/Header";  // Importing the Header component
import Diary from "./Pages/Diary";  // Importing the Diary page component
import Stats from "./Pages/Stats";  // Importing the Stats page component
import Profile from "./Pages/Profile";  // Importing the Profile page component

const App = () => {
    // useState hook to manage state for maintenance calories and food data
    const [maintenanceCalories, setMaintenanceCalories] = useState(null);
    const [foodData, setFoodData] = useState({
        // Initial food data for today's date with a sample item
        [new Date().toISOString().split("T")[0]]: [
            { name: "Hillshire Farm Turkey Breast", carbs: 2, fats: 1, protein: 17, calories: 80 },
        ],
    });

    return (
        <Router>
            {/* Header component will be displayed on all pages */}
            <Header />

            {/* Routes for the different pages */}
            <Routes>
                {/* Route for the Diary page */}
                <Route
                    path="/"  // The root path of the application
                    element={
                        <Diary 
                            maintenanceCalories={maintenanceCalories}  // Passing maintenanceCalories to Diary page
                            foodData={foodData}  // Passing foodData to Diary page
                            setFoodData={setFoodData}  // Passing setFoodData to Diary page for updating food data
                        />
                    }
                />
                
                {/* Route for the Stats page */}
                <Route 
                    path="/stats"  // Path for the stats page
                    element={
                        <Stats 
                            maintenanceCalories={maintenanceCalories}  // Passing maintenanceCalories to Stats page
                            foodData={foodData}  // Passing foodData to Stats page
                        />
                    } 
                />
                
                {/* Route for the Profile page */}
                <Route
                    path="/metrics"  // Path for the metrics page
                    element={
                        <Profile setMaintenanceCalories={setMaintenanceCalories} />  // Passing setMaintenanceCalories to Profile page
                    }
                />
            </Routes>
        </Router>
    );
};

export default App;  // Exporting the App component for use in other parts of the application
