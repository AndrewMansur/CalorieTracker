import React, { useState } from "react";

const FoodTable = () => {
  // State for selected date
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]); // Default to today's date

  // State for food data by date
  // Key is the date, value is the array of food items for that specific date
  const [foodData, setFoodData] = useState({[new Date().toISOString().split("T")[0]]: [
      { name: "Hillshire Farm Turkey Breast", carbs: 2, fats: 1, protein: 17, calories: 80 },
    ],
  });

  // Function to handle date change
  const handleDateChange = (e) => {
    const newDate = e.target.value;
    setSelectedDate(newDate);

    // If no data exists for the new date, initialize it
    if (!foodData[newDate]) {
      setFoodData((prevData) => ({
        ...prevData,
        [newDate]: [],
      }));
    }
  };

  // Function to add a new food item
  const addFoodItem = () => {
    setFoodData((prevData) => ({
      ...prevData,
      [selectedDate]: [
        ...prevData[selectedDate],
        { name: "New Food Item", carbs: 0, fats: 0, protein: 0, calories: 0 },
      ],
    }));
  };

  // Function to update a food item
  const updateFoodItem = (index, field, value) => {
    setFoodData((prevData) => {
      const updatedItems = [...prevData[selectedDate]];
      updatedItems[index][field] = field === "name" ? value : parseFloat(value) || null;
      return {
        ...prevData,
        [selectedDate]: updatedItems,
      };
    });
  };

  // Calculate totals for the selected date
  const totals = (foodData[selectedDate] || []).reduce(
    (acc, item) => ({
      carbs: acc.carbs + item.carbs,
      fats: acc.fats + item.fats,
      protein: acc.protein + item.protein,
      calories: acc.calories + item.calories,
    }),
    { carbs: 0, fats: 0, protein: 0, calories: 0 }
  );

  return (
    <div>
      {/* Date Picker */}
      <div style={{ marginBottom: "20px" }}>
        <label htmlFor="date">Select Date: </label>
        <input
          type="date"
          id="date"
          value={selectedDate}
          onChange={handleDateChange}
        />
      </div>

      {/* Food Table */}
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

      {/* Add Food Item Button */}
      <button onClick={addFoodItem} style={{ marginTop: "10px" }}>
        Add Food Item
      </button>
    </div>
  );
};

export default FoodTable;
