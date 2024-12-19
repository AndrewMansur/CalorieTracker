import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import '../App.css';

const Stats = ({ foodData = {}, maintenanceCalories = 2000 }) => {
  const [selectedView, setSelectedView] = useState('week');
  
  const formatDate = (date) => {
    return date.toISOString().split('T')[0];
  };

  const addDays = (date, days) => {
    const newDate = new Date(date);
    newDate.setDate(date.getDate() + days);
    return newDate;
  };

  const getDateRange = (view) => {
    const today = new Date();
    const startDate = new Date(today);
    
    if (view === 'week') {
      startDate.setDate(today.getDate() - today.getDay());
      return {
        start: startDate,
        end: addDays(startDate, 6)
      };
    } else {
      startDate.setDate(1);
      const endDate = new Date(today.getFullYear(), today.getMonth() + 1, 0);
      return {
        start: startDate,
        end: endDate
      };
    }
  };

  const calculateDailyTotal = (date) => {
    try {
      const dateStr = formatDate(date);
      const dayData = foodData[dateStr] || [];
      return dayData.reduce((acc, item) => acc + (Number(item.calories) || 0), 0);
    } catch (error) {
      console.error('Error calculating daily total:', error);
      return 0;
    }
  };

  const calculateStats = (view) => {
    try {
      const { start, end } = getDateRange(view);
      let totalCalories = 0;
      let daysOverBudget = 0;
      let daysUnderBudget = 0;
      let maxCalories = 0;
      let minCalories = Infinity;
      let dayCount = 0;
      let dailyData = [];

      let currentDate = new Date(start);
      while (currentDate <= end) {
        const dailyTotal = calculateDailyTotal(currentDate);
        totalCalories += dailyTotal;
        dayCount++;
        
        if (dailyTotal > maintenanceCalories) daysOverBudget++;
        if (dailyTotal < maintenanceCalories) daysUnderBudget++;
        
        maxCalories = Math.max(maxCalories, dailyTotal);
        minCalories = Math.min(minCalories, dailyTotal || 0);
        
        // Add data point for the line graph
        dailyData.push({
          date: formatDate(currentDate),
          calories: dailyTotal
        });
        
        currentDate = addDays(currentDate, 1);
      }

      return {
        totalCalories,
        daysOverBudget,
        daysUnderBudget,
        maxCalories,
        minCalories: minCalories === Infinity ? 0 : minCalories,
        averageCalories: dayCount > 0 ? totalCalories / dayCount : 0,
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

  const currentStats = calculateStats(selectedView);
  const todayTotal = calculateDailyTotal(new Date());
  const overBudget = Math.max(0, todayTotal - maintenanceCalories);
  const remainingOrOver = overBudget || (maintenanceCalories - todayTotal);

  const donutData = [
    { name: 'Consumed', value: todayTotal, color: '#4ade80' },
    { name: 'Remaining', value: remainingOrOver, color: overBudget ? '#ef4444' : '#22c55e' }
  ];

  if (!foodData) {
    return <div className="error-message">No food data available</div>;
  }

  return (
    <div className="stats-container">
      <div className="button-container">
        <button
          className={`view-button ${selectedView === 'week' ? 'active' : 'inactive'}`}
          onClick={() => setSelectedView('week')}
        >
          Week
        </button>
        <button
          className={`view-button ${selectedView === 'month' ? 'active' : 'inactive'}`}
          onClick={() => setSelectedView('month')}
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