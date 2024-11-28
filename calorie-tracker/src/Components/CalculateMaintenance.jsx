import React, { useState } from "react";
import "../App.css"; // Import the CSS file

const CalculateMaintenance = () => {
    const [selectedSex, setSelectedSex] = useState("Male");
    const [selectedHeightUnit, setSelectedHeightUnit] = useState("Feet");
    const [selectedWeightUnit, setSelectedWeightUnit] = useState("Pounds");
    const [age, setAge] = useState("");
    const [heightFeet, setHeightFeet] = useState("");
    const [heightInches, setHeightInches] = useState("");
    const [weight, setWeight] = useState("");
    const [maintenanceCalories, setMaintenanceCalories] = useState(null);

    // Calculate maintenance calories based on the Mifflin-St Jeor equation
    const calculateMaintenanceCalories = () => {
        // Convert height to centimeters
        let heightInCm = selectedHeightUnit === "Feet" ? 
            (parseFloat(heightFeet) * 30.48) + (parseFloat(heightInches) * 2.54) : 
            parseFloat(heightFeet) * 100;

        // Convert weight to kilograms
        let weightInKg = selectedWeightUnit === "Pounds" ? 
            parseFloat(weight) * 0.453592 : 
            parseFloat(weight);

        // Mifflin-St Jeor equation
        let bmr;
        if (selectedSex === "Male") {
            bmr = 10 * weightInKg + 6.25 * heightInCm - 5 * parseInt(age) + 5;
        } else {
            bmr = 10 * weightInKg + 6.25 * heightInCm - 5 * parseInt(age) - 161;
        }

        // Assuming activity factor of 1.2 (sedentary), you can adjust based on input
        const maintenance = bmr * 1.2;

        setMaintenanceCalories(maintenance.toFixed(2)); // Show result with two decimal places
    };



    return (
        <div className="container">
            {/* Age Input */}
            <div className="form-group">
                <h2>Age</h2>
                <input 
                    type="number" 
                    placeholder="Years" 
                    className="input" 
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                />
            </div>

            {/* Sex Toggle */}
            <div className="form-group">
                <h2>Sex</h2>
                <div className="toggle-buttons">
                    {["Male", "Female"].map((sex) => (
                        <button
                            key={sex}
                            onClick={() => setSelectedSex(sex)}
                            className={`toggle-btn ${
                                selectedSex === sex ? "active" : ""
                            }`}
                        >
                            {sex}
                        </button>
                    ))}
                </div>
            </div>

            // Height Input
            <div className="form-group">
                <h2>Height</h2>
                <div className="toggle-buttons">
                    {["Feet", "Meters"].map((unit) => (
                        <button
                            key={unit}
                            onClick={() => setSelectedHeightUnit(unit)}
                            className={`toggle-btn ${
                                selectedHeightUnit === unit ? "active" : ""
                            }`}
                        >
                            {unit}
                        </button>
                    ))}
                </div>
                {/* Conditionally render height inputs based on selected unit */}
                {selectedHeightUnit === "Feet" && (
                    <div className="small-inputs">
                        <input
                            type="number"
                            placeholder="Feet"
                            className="input"
                            value={heightFeet}
                            onChange={(e) => setHeightFeet(e.target.value)}
                        />
                        <input
                            type="number"
                            placeholder="Inches"
                            className="input"
                            value={heightInches}
                            onChange={(e) => setHeightInches(e.target.value)}
                        />
                    </div>
                )}

                {selectedHeightUnit === "Meters" && (
                    <div className="small-inputs">
                        <input
                            type="number"
                            placeholder="Meters"
                            className="input"
                            value={heightFeet}
                            onChange={(e) => setHeightFeet(e.target.value)} // Use this for meters as well
                        />
                    </div>
                )}
            </div>

            {/* Weight Input */}
            <div className="form-group">
                <h2>Weight</h2>
                <div className="toggle-buttons">
                    {["Pounds", "Kilograms"].map((unit) => (
                        <button
                            key={unit}
                            onClick={() => setSelectedWeightUnit(unit)}
                            className={`toggle-btn ${
                                selectedWeightUnit === unit ? "active" : ""
                            }`}
                        >
                            {unit}
                        </button>
                    ))}
                </div>
                <input
                    type="number"
                    placeholder={selectedWeightUnit}
                    className="input"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                />
            </div>

            {/* Calculate Button */}
            <div className="form-group">
                <button onClick={calculateMaintenanceCalories} className="calculate-btn">
                    Calculate Maintenance Calories
                </button>
            </div>

            {/* Display Maintenance Calories */}
            {maintenanceCalories && (
                <div className="result">
                    <h3>Your Maintenance Calories: {maintenanceCalories} kcal/day</h3>
                </div>
            )}
        </div>
    );
};

export default CalculateMaintenance;
