import React, { useState } from "react";

// Define the CalculateMaintenance component
const CalculateMaintenance = ({ setMaintenanceCalories }) => {
    // State variables to hold the form input values and calculated maintenance calories
    const [selectedSex, setSelectedSex] = useState("Male");
    const [selectedHeightUnit, setSelectedHeightUnit] = useState("Feet");
    const [selectedWeightUnit, setSelectedWeightUnit] = useState("Pounds");
    const [age, setAge] = useState("");
    const [heightFeet, setHeightFeet] = useState("");
    const [heightInches, setHeightInches] = useState("");
    const [weight, setWeight] = useState("");
    const [localMaintenanceCalories, setLocalMaintenanceCalories] = useState(null);

    // Function to calculate maintenance calories based on user input
    const calculateMaintenanceCalories = () => {
        // Convert height to centimeters depending on the selected unit (Feet or Meters)
        let heightInCm = selectedHeightUnit === "Feet" ? 
            (parseFloat(heightFeet) * 30.48) + (parseFloat(heightInches) * 2.54) : 
            parseFloat(heightFeet) * 100;

        // Convert weight to kilograms depending on the selected unit (Pounds or Kilograms)
        let weightInKg = selectedWeightUnit === "Pounds" ? 
            parseFloat(weight) * 0.453592 : 
            parseFloat(weight);

        // Calculate Basal Metabolic Rate (BMR) based on sex, weight, height, and age
        let bmr;
        if (selectedSex === "Male") {
            bmr = 10 * weightInKg + 6.25 * heightInCm - 5 * parseInt(age) + 5; // Mifflin-St Jeor equation for male
        } else {
            bmr = 10 * weightInKg + 6.25 * heightInCm - 5 * parseInt(age) - 161; // Mifflin-St Jeor equation for female
        }

        // Calculate maintenance calories by multiplying BMR by activity factor (1.2 for sedentary)
        const maintenance = bmr * 1.2;
        
        // Set local and global maintenance calories (global state is managed by the parent component)
        setLocalMaintenanceCalories(maintenance.toFixed(2));
        setMaintenanceCalories(maintenance.toFixed(2)); // Update App-level state
    };

    return (
        <div className="container">
            {/* Age input section */}
            <div className="form-group">
                <h2>Age</h2>
                <input 
                    type="number" 
                    placeholder="Years" 
                    className="input" 
                    value={age}
                    onChange={(e) => setAge(e.target.value)} // Update age state when input changes
                />
            </div>

            {/* Sex selection section */}
            <div className="form-group">
                <h2>Sex</h2>
                <div className="toggle-buttons">
                    {["Male", "Female"].map((sex) => (
                        <button
                            key={sex}
                            onClick={() => setSelectedSex(sex)} // Update selected sex when button is clicked
                            className={`toggle-btn ${selectedSex === sex ? "active" : ""}`}
                        >
                            {sex}
                        </button>
                    ))}
                </div>
            </div>

            {/* Height input section with unit toggle */}
            <div className="form-group">
                <h2>Height</h2>
                <div className="toggle-buttons">
                    {["Feet", "Meters"].map((unit) => (
                        <button
                            key={unit}
                            onClick={() => setSelectedHeightUnit(unit)} // Update height unit when button is clicked
                            className={`toggle-btn ${selectedHeightUnit === unit ? "active" : ""}`}
                        >
                            {unit}
                        </button>
                    ))}
                </div>
                {/* Display input fields for height in Feet or Meters */}
                {selectedHeightUnit === "Feet" && (
                    <div className="small-inputs">
                        <input
                            type="number"
                            placeholder="Feet"
                            className="input"
                            value={heightFeet}
                            onChange={(e) => setHeightFeet(e.target.value)} // Update feet value when input changes
                        />
                        <input
                            type="number"
                            placeholder="Inches"
                            className="input"
                            value={heightInches}
                            onChange={(e) => setHeightInches(e.target.value)} // Update inches value when input changes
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
                            onChange={(e) => setHeightFeet(e.target.value)} // Update meters value when input changes
                        />
                    </div>
                )}
            </div>

            {/* Weight input section with unit toggle */}
            <div className="form-group">
                <h2>Weight</h2>
                <div className="toggle-buttons">
                    {["Pounds", "Kilograms"].map((unit) => (
                        <button
                            key={unit}
                            onClick={() => setSelectedWeightUnit(unit)} // Update weight unit when button is clicked
                            className={`toggle-btn ${selectedWeightUnit === unit ? "active" : ""}`}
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
                    onChange={(e) => setWeight(e.target.value)} // Update weight state when input changes
                />
            </div>

            {/* Button to trigger the maintenance calories calculation */}
            <div className="form-group">
                <button onClick={calculateMaintenanceCalories} className="calculate-btn">
                    Calculate Maintenance Calories
                </button>
            </div>

            {/* Display calculated maintenance calories if available */}
            {localMaintenanceCalories && (
                <div className="result">
                    <h3>Your Maintenance Calories: {localMaintenanceCalories} kcal/day</h3>
                </div>
            )}
        </div>
    );
};

export default CalculateMaintenance;
