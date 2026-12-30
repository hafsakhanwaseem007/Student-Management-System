
import { useState } from "react";
import api from "./api/axios";
import Login from "./Login";
import Dashboard from "./Dashboard";
import { Route, Routes, Navigate } from "react-router-dom";
import Course from "./Course";

function App() {

    const [isLoggedIn, SetIsLoggedIn] = useState(
        !!localStorage.getItem("token")
    );

  const logout = () => {
    api.post("/logout")
        .catch((error) => {
            console.log(error.response?.data);
        })
        .finally(() => {
            localStorage.removeItem("token");
            SetIsLoggedIn(false);
        });
};
    return (
        <Routes>
            <Route
                path="/login"
                element={
                    isLoggedIn
                        ? <Navigate to="/dashboard" />
                        : <Login onLogin={() => SetIsLoggedIn(true)} />
                }
            />

            <Route
                path="/dashboard"
                element={
                    isLoggedIn
                        ? <Dashboard onLogout={logout} />
                        : <Navigate to="/login" />
                }
            />

            <Route
                path="/"
                element={
                    <Navigate to={isLoggedIn ? "/dashboard" : "/login"} />
                }
            />

            <Route
    path="/course"
    element={
        isLoggedIn
            ? <Course />
            : <Navigate to="/login" />
    }
/>
        </Routes>
    );
}

export default App;
