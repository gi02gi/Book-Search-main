import { useState } from "react";
import { getLocal } from "../utils/localStorage";
import { Link } from "react-router-dom";

const Authorization = ({ setCurUser, nav }) => {
    const [isError, setIsError] = useState(false);

    const handleAuthorization = (e) => {
        e.preventDefault();

        const email = e.target.email.value.trim().toLowerCase();
        const password = e.target.password.value;

        const users = getLocal("users") || [];
        const accountIndex = users.findIndex(cur => cur.email?.toLowerCase() === email && cur.password === password);

        if (accountIndex === -1) {
            setIsError(true);
            return;
        }

        const user = users[accountIndex];
        setCurUser({ username: user.username, email: user.email, favorites: user.favorites || [] });
        nav("/");
    }

    return (
        <main className="auth-page">
            <section className="auth-card">
                <p className="eyebrow">Welcome back</p>
                <h1>Sign in</h1>
                <form className="auth-form" onSubmit={handleAuthorization}>
                    <div className="field">
                        <label htmlFor="email">Email</label>
                        <input className="input" type="email" name="email" id="email" placeholder="Enter email..." autoComplete="email" required />
                    </div>

                    <div className="field">
                        <label htmlFor="password">Password</label>
                        <input className="input" type="password" name="password" id="password" placeholder="Enter password..." autoComplete="current-password" required />
                    </div>

                    <button className="button" type="submit">Sign in</button>

                    <p className="form-error" role="alert">{isError ? "We couldn't find an account with those details." : ""}</p>

                    <p className="form-link">Don't have an account? <Link to="/register">Register</Link></p>
                </form>
            </section>
        </main>
    );
}

export default Authorization;
