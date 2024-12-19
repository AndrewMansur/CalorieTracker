import React from "react";
import CalculateMaintenance from "../Components/CalculateMaintenance";

const Profile = ({ setMaintenanceCalories }) => {
    return (
        <div>
            <CalculateMaintenance setMaintenanceCalories={setMaintenanceCalories} />
        </div>
    );
};

export default Profile;