import React from "react"; // Import React to create a functional component
import FoodTable from "../Components/FoodTable"; // Import the FoodTable component to display food data

const Diary = ({ maintenanceCalories, foodData, setFoodData }) => {
    // Get today's date in YYYY-MM-DD format
    const today = new Date().toISOString().split("T")[0];

    // Get today's food items from foodData, or an empty array if no data for today
    const todaysFoodItems = foodData[today] || [];

    // Calculate today's total calories consumed by summing up the calories of all food items
    const todaysTotalCalories = todaysFoodItems.reduce((acc, item) => acc + item.calories, 0);

    // Calculate the remaining calories based on maintenance calories and total calories consumed
    const remainingCalories = maintenanceCalories ? maintenanceCalories - todaysTotalCalories : null;

    return (
        <div>
            <div className="calenderCalorieCount">
                {/* Display daily maintenance calories and calories summary */}
                {maintenanceCalories && (
                    <div className="maintenance-calories">
                        <h3>Daily Maintenance Calories: {maintenanceCalories} kcal</h3>
                        <div className="calories-summary">
                            <p>Consumed Today: {todaysTotalCalories} kcal</p>
                            <p>Remaining: {remainingCalories} kcal</p>
                        </div>
                    </div>
                )}
            </div>
            <div>
                {/* Render the FoodTable component to display food items for the day */}
                <FoodTable foodData={foodData} setFoodData={setFoodData} />
            </div>
        </div>
    );
};

export default Diary; // Export the Diary component to be used in other parts of the app
