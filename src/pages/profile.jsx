import { useState } from "react";

function Profile() {
  const [loggedIn, setLoggedIn] = useState(false);

  return (
    <div className="profile">

      <div className="profile-card">

        <div className="profile-icon">
          👤
        </div>

        <h1>User Profile</h1>

        {loggedIn ? (
          <>
            <p>Welcome back, User!</p>

            <button
              onClick={() => setLoggedIn(false)}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <p>Please login to continue.</p>

            <button
              onClick={() => setLoggedIn(true)}
            >
              Login
            </button>
          </>
        )}

      </div>

    </div>
  );
}

export default Profile;