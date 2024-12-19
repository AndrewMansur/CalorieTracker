import React from "react"; // Import React to create a functional component
import CalculateMaintenance from "../Components/CalculateMaintenance"; // Import the CalculateMaintenance component to allow the user to calculate their maintenance calories

const Profile = ({ setMaintenanceCalories }) => {
    return (
        <div>
            {/* Render the CalculateMaintenance component and pass down the setMaintenanceCalories function as a prop */}
            <CalculateMaintenance setMaintenanceCalories={setMaintenanceCalories} />
        </div>
    );
};

export default Profile; // Export the Profile component to be used in other parts of the app
