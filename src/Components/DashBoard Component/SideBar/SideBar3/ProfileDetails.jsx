import React from "react";

const ProfileDetails = () => {
  return (
    <div className="profile-details">
      <div className="profile-content">
        <img src="image/profile.jpg" alt="profileImg" />
      </div>
      <div className="name-job">
        <div className="profile_name">Prem Shahi</div>
        <div className="job">Web Designer</div>
      </div>
      <i className="bx bx-log-out"></i>
    </div>
  );
};

export default ProfileDetails;