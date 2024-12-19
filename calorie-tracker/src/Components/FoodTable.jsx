import React, { useState } from "react";

// Define the FoodTable component, which accepts `foodData` and `setFoodData` as props
const FoodTable = ({ foodData, setFoodData }) => {
    // State to track the currently selected date (defaults to today's date)
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);

    // Handle date change to update the selected date and ensure food data for the new date is available
    const handleDateChange = (e) => {
        const newDate = e.target.value;
        setSelectedDate(newDate);

        // If no data exists for the selected date, initialize it with an empty array
        if (!foodData[newDate]) {
            setFoodData((prevData) => ({
                ...prevData,
                [newDate]: [],
            }));
        }
    };

    // Add a new food item to the list for the selected date
    const addFoodItem = () => {
        setFoodData((prevData) => ({
            ...prevData,
            [selectedDate]: [
                ...prevData[selectedDate], // Add the new item to the existing food items for the date
                { name: "New Food Item", carbs: 0, fats: 0, protein: 0, calories: 0 }, // Default new food item values
            ],
        }));
    };

    // Update the properties of a specific food item based on its index and field name
    const updateFoodItem = (index, field, value) => {
        setFoodData((prevData) => {
            const updatedItems = [...prevData[selectedDate]]; // Clone the current food items for the selected date
            updatedItems[index][field] = field === "name" ? value : parseFloat(value) || 0; // Update the specific field
            return {
                ...prevData,
                [selectedDate]: updatedItems, // Update the food data with the modified item
            };
        });
    };

    // Calculate the totals for carbs, fats, protein, and calories for the selected date
    const totals = (foodData[selectedDate] || []).reduce(
        (acc, item) => ({
            carbs: acc.carbs + (item.carbs || 0),
            fats: acc.fats + (item.fats || 0),
            protein: acc.protein + (item.protein || 0),
            calories: acc.calories + (item.calories || 0),
        }),
        { carbs: 0, fats: 0, protein: 0, calories: 0 } // Initial accumulator values
    );

    return (
        <div>
            {/* Date selection input */}
            <div style={{ marginBottom: "20px" }}>
                <label htmlFor="date">Select Date: </label>
                <input
                    type="date"
                    id="date"
                    value={selectedDate}
                    onChange={handleDateChange} // Update selected date when changed
                />
            </div>

            {/* Food items table */}
            <table border="1" style={{ width: "100%", textAlign: "center" }}>
                <thead>
                    <tr>
                        <th>Food Item</th>
                        <th>Carbs (g)</th>
                        <th>Fats (g)</th>
                        <th>Protein (g)</th>
                        <th>Calories</th>
                    </tr>
                </thead>
                <tbody>
                    {/* Render food items for the selected date */}
                    {(foodData[selectedDate] || []).map((item, index) => (
                        <tr key={index}>
                            {/* Input fields for each food item (name, carbs, fats, protein, calories) */}
                            <td>
                                <input
                                    type="text"
                                    value={item.name}
                                    onChange={(e) => updateFoodItem(index, "name", e.target.value)} // Update the name field
                                />
                            </td>
                            <td>
                                <input
                                    type="number"
                                    value={item.carbs}
                                    onChange={(e) => updateFoodItem(index, "carbs", e.target.value)} // Update the carbs field
                                />
                            </td>
                            <td>
                                <input
                                    type="number"
                                    value={item.fats}
                                    onChange={(e) => updateFoodItem(index, "fats", e.target.value)} // Update the fats field
                                />
                            </td>
                            <td>
                                <input
                                    type="number"
                                    value={item.protein}
                                    onChange={(e) => updateFoodItem(index, "protein", e.target.value)} // Update the protein field
                                />
                            </td>
                            <td>
                                <input
                                    type="number"
                                    value={item.calories}
                                    onChange={(e) => updateFoodItem(index, "calories", e.target.value)} // Update the calories field
                                />
                            </td>
                        </tr>
                    ))}
                </tbody>
                {/* Totals row (sums up the values for carbs, fats, protein, and calories) */}
                <tfoot>
                    <tr>
                        <td><strong>Totals</strong></td>
                        <td><strong>{totals.carbs}</strong></td>
                        <td><strong>{totals.fats}</strong></td>
                        <td><strong>{totals.protein}</strong></td>
                        <td><strong>{totals.calories}</strong></td>
                    </tr>
                </tfoot>
            </table>

            {/* Button to add a new food item */}
            <button onClick={addFoodItem} style={{ marginTop: "10px" }}>
                Add Food Item
            </button>
        </div>
    );
};

export default FoodTable;
