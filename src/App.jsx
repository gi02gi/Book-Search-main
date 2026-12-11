import { useEffect, useState } from "react";
import { Link, Route, Routes, useNavigate } from "react-router-dom";
import Register from "./pages/Register.jsx";
import Authorization from "./pages/Authorization.jsx";
import Home from "./pages/Home.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Favorites from "./pages/Favorites.jsx";
import { getLocal, setLocal } from "./utils/localStorage.js";

const App = () => {
    const [curUser, setCurUser] = useState(() => {
        const savedUser = getLocal("curUser");
        return savedUser?.email
            ? { username: savedUser.username, email: savedUser.email, favorites: savedUser.favorites || [] }
            : {};
    });
    const navigate = useNavigate();

    useEffect(() => {
        setLocal("curUser", curUser);
    }, [curUser]);

    return (
        <Routes>
            <Route
                path="/"
                element={
                    <ProtectedRoute curUser={curUser}>
                        <Home curUser={curUser} setCurUser={setCurUser} />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/favorites"
                element={
                    <ProtectedRoute curUser={curUser}>
                        <Favorites curUser={curUser} setCurUser={setCurUser} />
                    </ProtectedRoute>
                }
            />
            <Route path="/register" element={<Register setCurUser={setCurUser} nav={navigate} />} />
            <Route path="/authorization" element={<Authorization setCurUser={setCurUser} nav={navigate} />} />
            <Route
                path="*"
                element={
                    <main className="page-shell">
                        <h1>Page not found</h1>
                        <p><Link to="/">Return to search</Link></p>
                    </main>
                }
            />
        </Routes>
    );
}

export default App;
