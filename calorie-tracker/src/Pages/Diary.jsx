import React from "react";
import FoodTable from "../Components/FoodTable";

const Diary = ({ maintenanceCalories, foodData, setFoodData }) => {
    const today = new Date().toISOString().split("T")[0];
    const todaysFoodItems = foodData[today] || [];
    const todaysTotalCalories = todaysFoodItems.reduce((acc, item) => acc + item.calories, 0);
    const remainingCalories = maintenanceCalories ? maintenanceCalories - todaysTotalCalories : null;

    return (
        <div>
            <div className="calenderCalorieCount">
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
                <FoodTable foodData={foodData} setFoodData={setFoodData} />
            </div>
        </div>
    );
};

export default Diary;