import React, { useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";

import Home from "./Pages/Home/Home";
import Profile from "./Pages/Profile/Profile";
import FriendsId from "./Pages/FriendsId/FriendsId";
import Notification from "./Pages/Notification/Notification";
import Login from "./Pages/RegisterPage/Login";
import SignUp from "./Pages/RegisterPage/SignUp";
import Footer from "./Components/Footer/Footer";

const App = () => {
  const [friendProfile, setFriendsProfile] = useState([]);
  const location = useLocation();

  const hideFooter =
    location.pathname === "/" || location.pathname === "/signup";

  return (
    <div className="appLayout">
      <div className="pageContent">
        <Routes>
          <Route path="/home" element={<Home setFriendsProfile={setFriendsProfile} />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/friendsId" element={<FriendsId friendProfile={friendProfile} />} />
          <Route path="/notification" element={<Notification />} />
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
        </Routes>
      </div>

      {!hideFooter && <Footer />}
    </div>
  );
};

export default App;
