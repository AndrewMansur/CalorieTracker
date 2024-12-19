import React, { useState } from "react";

const CalculateMaintenance = ({ setMaintenanceCalories }) => {
    const [selectedSex, setSelectedSex] = useState("Male");
    const [selectedHeightUnit, setSelectedHeightUnit] = useState("Feet");
    const [selectedWeightUnit, setSelectedWeightUnit] = useState("Pounds");
    const [age, setAge] = useState("");
    const [heightFeet, setHeightFeet] = useState("");
    const [heightInches, setHeightInches] = useState("");
    const [weight, setWeight] = useState("");
    const [localMaintenanceCalories, setLocalMaintenanceCalories] = useState(null);

    const calculateMaintenanceCalories = () => {
        let heightInCm = selectedHeightUnit === "Feet" ? 
            (parseFloat(heightFeet) * 30.48) + (parseFloat(heightInches) * 2.54) : 
            parseFloat(heightFeet) * 100;

        let weightInKg = selectedWeightUnit === "Pounds" ? 
            parseFloat(weight) * 0.453592 : 
            parseFloat(weight);

        let bmr;
        if (selectedSex === "Male") {
            bmr = 10 * weightInKg + 6.25 * heightInCm - 5 * parseInt(age) + 5;
        } else {
            bmr = 10 * weightInKg + 6.25 * heightInCm - 5 * parseInt(age) - 161;
        }

        const maintenance = bmr * 1.2;
        
        setLocalMaintenanceCalories(maintenance.toFixed(2));
        setMaintenanceCalories(maintenance.toFixed(2)); // Update App-level state
    };

    return (
        <div className="container">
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
                            onChange={(e) => setHeightFeet(e.target.value)}
                        />
                    </div>
                )}
            </div>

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

            <div className="form-group">
                <button onClick={calculateMaintenanceCalories} className="calculate-btn">
                    Calculate Maintenance Calories
                </button>
            </div>

            {localMaintenanceCalories && (
                <div className="result">
                    <h3>Your Maintenance Calories: {localMaintenanceCalories} kcal/day</h3>
                </div>
            )}
        </div>
    );
};

export default CalculateMaintenance;