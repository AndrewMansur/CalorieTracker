import React, { useState } from 'react'; // Import React and useState hook
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'; // Importing components from recharts for creating graphs and charts
import '../App.css'; // Import the CSS file for styling

const Stats = ({ foodData = {}, maintenanceCalories = 2000 }) => {
  const [selectedView, setSelectedView] = useState('week'); // Set the default view to 'week'

  // Function to format the date to 'YYYY-MM-DD'
  const formatDate = (date) => {
    return date.toISOString().split('T')[0];
  };

  // Function to add days to a given date
  const addDays = (date, days) => {
    const newDate = new Date(date);
    newDate.setDate(date.getDate() + days);
    return newDate;
  };

  // Function to get the date range based on selected view (week or month)
  const getDateRange = (view) => {
    const today = new Date();
    const startDate = new Date(today);

    if (view === 'week') {
      startDate.setDate(today.getDate() - today.getDay()); // Set start date to the beginning of the week
      return {
        start: startDate,
        end: addDays(startDate, 6) // Set end date to 6 days after the start date
      };
    } else {
      startDate.setDate(1); // Set start date to the first day of the month
      const endDate = new Date(today.getFullYear(), today.getMonth() + 1, 0); // Set end date to the last day of the month
      return {
        start: startDate,
        end: endDate
      };
    }
  };

  // Function to calculate the total calories consumed on a given date
  const calculateDailyTotal = (date) => {
    try {
      const dateStr = formatDate(date); // Convert date to string format
      const dayData = foodData[dateStr] || []; // Get the food data for the given date
      return dayData.reduce((acc, item) => acc + (Number(item.calories) || 0), 0); // Sum the calories for the day
    } catch (error) {
      console.error('Error calculating daily total:', error);
      return 0;
    }
  };

  // Function to calculate stats for the given date range (week or month)
  const calculateStats = (view) => {
    try {
      const { start, end } = getDateRange(view); // Get the date range
      let totalCalories = 0;
      let daysOverBudget = 0;
      let daysUnderBudget = 0;
      let maxCalories = 0;
      let minCalories = Infinity;
      let dayCount = 0;
      let dailyData = [];

      let currentDate = new Date(start);
      while (currentDate <= end) {
        const dailyTotal = calculateDailyTotal(currentDate); // Get the total calories for the current day
        totalCalories += dailyTotal;
        dayCount++;

        if (dailyTotal > maintenanceCalories) daysOverBudget++; // Count days over budget
        if (dailyTotal < maintenanceCalories) daysUnderBudget++; // Count days under budget

        maxCalories = Math.max(maxCalories, dailyTotal); // Track the maximum calories consumed in a day
        minCalories = Math.min(minCalories, dailyTotal || 0); // Track the minimum calories consumed in a day

        // Add data point for the line graph
        dailyData.push({
          date: formatDate(currentDate),
          calories: dailyTotal
        });

        currentDate = addDays(currentDate, 1); // Move to the next day
      }

      return {
        totalCalories,
        daysOverBudget,
        daysUnderBudget,
        maxCalories,
        minCalories: minCalories === Infinity ? 0 : minCalories, // Set minCalories to 0 if no data
        averageCalories: dayCount > 0 ? totalCalories / dayCount : 0, // Calculate average calories
        dailyData
      };
    } catch (error) {
      console.error('Error calculating stats:', error);
      return {
        totalCalories: 0,
        daysOverBudget: 0,
        daysUnderBudget: 0,
        maxCalories: 0,
        minCalories: 0,
        averageCalories: 0,
        dailyData: []
      };
    }
  };

  // Get the stats for the selected view (week or month)
  const currentStats = calculateStats(selectedView);
  const todayTotal = calculateDailyTotal(new Date()); // Get today's total calories
  const overBudget = Math.max(0, todayTotal - maintenanceCalories); // Calculate how many calories over budget today
  const remainingOrOver = overBudget || (maintenanceCalories - todayTotal); // Calculate remaining or over calories

  // Data for the donut chart
  const donutData = [
    { name: 'Consumed', value: todayTotal, color: '#4ade80' },
    { name: 'Remaining', value: remainingOrOver, color: overBudget ? '#ef4444' : '#22c55e' }
  ];

  // If no food data is available, show an error message
  if (!foodData) {
    return <div className="error-message">No food data available</div>;
  }

  return (
    <div className="stats-container">
      {/* Button to switch between weekly and monthly views */}
      <div className="button-container">
        <button
          className={`view-button ${selectedView === 'week' ? 'active' : 'inactive'}`}
          onClick={() => setSelectedView('week')} // Switch to weekly view
        >
          Week
        </button>
        <button
          className={`view-button ${selectedView === 'month' ? 'active' : 'inactive'}`}
          onClick={() => setSelectedView('month')} // Switch to monthly view
        >
          Month
        </button>
      </div>

      <div className="stats-grid">
        {/* Today's Calories Donut Chart */}
        <div className="stats-card">
          <div className="card-header">
            <h2 className="card-title">Today's Calories</h2>
          </div>
          <div className="card-content">
            <div className="donut-container">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={donutData}
                    innerRadius="60%"
                    outerRadius="80%"
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {donutData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="donut-center">
                <div className="donut-value">
                  {overBudget ? `${Math.round(overBudget)}` : `${Math.round(remainingOrOver)}`}
                </div>
                <div className="donut-label">
                  {overBudget ? 'OVER BUDGET' : 'REMAINING'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Period Statistics */}
        <div className="stats-card">
          <div className="card-header">
            <h2 className="card-title">{selectedView === 'week' ? 'Weekly' : 'Monthly'} Overview</h2>
          </div>
          <div className="card-content">
            <div className="metrics-grid">
              <div>
                <p className="stat-label">Average Calories</p>
                <p className="stat-value">{Math.round(currentStats.averageCalories)}</p>
              </div>
              <div>
                <p className="stat-label">Days Over Budget</p>
                <p className="stat-value">{currentStats.daysOverBudget}</p>
              </div>
              <div>
                <p className="stat-label">Highest Day</p>
                <p className="stat-value">{Math.round(currentStats.maxCalories)}</p>
              </div>
              <div>
                <p className="stat-label">Lowest Day</p>
                <p className="stat-value">{Math.round(currentStats.minCalories)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Calorie Trend Line Graph */}
      <div className="graph-container">
        <h2 className="card-title">Calorie Trend</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={currentStats.dailyData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line 
              type="monotone" 
              dataKey="calories" 
              stroke="#3b82f6" 
              strokeWidth={2}
            />
            {/* Add maintenance calories line */}
            <Line 
              type="monotone" 
              dataKey={() => maintenanceCalories}
              stroke="#ef4444"
              strokeDasharray="5 5"
              strokeWidth={1}
              name="Daily Target"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Stats;
