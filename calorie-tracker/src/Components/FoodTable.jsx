import React, { useState } from "react";

const FoodTable = ({ foodData, setFoodData }) => {
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);

    const handleDateChange = (e) => {
        const newDate = e.target.value;
        setSelectedDate(newDate);

        if (!foodData[newDate]) {
            setFoodData((prevData) => ({
                ...prevData,
                [newDate]: [],
            }));
        }
    };

    const addFoodItem = () => {
        setFoodData((prevData) => ({
            ...prevData,
            [selectedDate]: [
                ...prevData[selectedDate],
                { name: "New Food Item", carbs: 0, fats: 0, protein: 0, calories: 0 },
            ],
        }));
    };

    const updateFoodItem = (index, field, value) => {
        setFoodData((prevData) => {
            const updatedItems = [...prevData[selectedDate]];
            updatedItems[index][field] = field === "name" ? value : parseFloat(value) || 0;
            return {
                ...prevData,
                [selectedDate]: updatedItems,
            };
        });
    };

    const totals = (foodData[selectedDate] || []).reduce(
        (acc, item) => ({
            carbs: acc.carbs + (item.carbs || 0),
            fats: acc.fats + (item.fats || 0),
            protein: acc.protein + (item.protein || 0),
            calories: acc.calories + (item.calories || 0),
        }),
        { carbs: 0, fats: 0, protein: 0, calories: 0 }
    );

    return (
        <div>
            <div style={{ marginBottom: "20px" }}>
                <label htmlFor="date">Select Date: </label>
                <input
                    type="date"
                    id="date"
                    value={selectedDate}
                    onChange={handleDateChange}
                />
            </div>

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
                    {(foodData[selectedDate] || []).map((item, index) => (
                        <tr key={index}>
                            <td>
                                <input
                                    type="text"
                                    value={item.name}
                                    onChange={(e) => updateFoodItem(index, "name", e.target.value)}
                                />
                            </td>
                            <td>
                                <input
                                    type="number"
                                    value={item.carbs}
                                    onChange={(e) => updateFoodItem(index, "carbs", e.target.value)}
                                />
                            </td>
                            <td>
                                <input
                                    type="number"
                                    value={item.fats}
                                    onChange={(e) => updateFoodItem(index, "fats", e.target.value)}
                                />
                            </td>
                            <td>
                                <input
                                    type="number"
                                    value={item.protein}
                                    onChange={(e) => updateFoodItem(index, "protein", e.target.value)}
                                />
                            </td>
                            <td>
                                <input
                                    type="number"
                                    value={item.calories}
                                    onChange={(e) => updateFoodItem(index, "calories", e.target.value)}
                                />
                            </td>
                        </tr>
                    ))}
                </tbody>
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

            <button onClick={addFoodItem} style={{ marginTop: "10px" }}>
                Add Food Item
            </button>
        </div>
    );
};

export default FoodTable;