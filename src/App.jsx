import { Route, Routes } from "react-router-dom";
import Navbar from "./componets/Navbar";
import Sidebar from "./componets/Sidebar";
import Home from "./componets/Home";
import Video from "./componets/Video";
import Search from "./Pages/Search";   
import LikeVideo from "./Pages/LikeVideo";
import WatchLater from "./Pages/WatchLater";
import "./App.css";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setToken } from "./tokenSlice";

 const App = () => {
  const dispatch = useDispatch();
  const accessToken = useSelector((state) => state.token.accessToken);

  const [googleClient, setGoogleClient] = useState(null);
  const redirectToLoginPageHandler = () => {
    if (googleClient) {
      googleClient.requestAccessToken();
    }
  };

  useEffect(() => {

    const client = window.google.accounts.oauth2.initTokenClient({
      client_id: "1025234682620-119a0tr2o4ja43m86cv0ur6hgpsn11js.apps.googleusercontent.com",
      scope: "https://www.googleapis.com/auth/youtube.force-ssl",

      callback: (response) => {
        console.log("Google response:", {
          error: response.error,
        });

        if (response.access_token) {
dispatch(setToken(response.access_token));
        }
      },
    });

    setGoogleClient(client);
  }, [dispatch]);

  return (
    <div>
      <Navbar
        onLogin={redirectToLoginPageHandler}
isLoggedIn={accessToken}
      />

      <div style={{ display: "flex" }}>
        <Sidebar />

        <div style={{ padding: "20px", flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />

            <Route
  path="/video/:Id"
  element={<Video/>}
/>
           
            <Route path="/search" element={<Search />} />
            <Route path="LikeVideo" element={<LikeVideo />} />
            <Route path="WatchLater" element={<WatchLater />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default App;
