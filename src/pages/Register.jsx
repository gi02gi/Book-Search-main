import { useState } from "react";
import { getLocal, setLocal } from "../utils/localStorage.js";
import { Link } from "react-router-dom";

const Register = ({ setCurUser, nav }) => {
    const [isError, setIsError] = useState(false);

    const handleRegister = (e) => {
        e.preventDefault();

        const username = e.target.username.value.trim();
        const email = e.target.email.value.trim().toLowerCase();
        const password = e.target.password.value;

        const users = getLocal("users") || [];

        if (users.some(cur => cur.email?.toLowerCase() === email)) {
            setIsError(true);
            return;
        }

        const newUser = { username, email, password, favorites: [] };

        users.push(newUser);
        setLocal("users", users);
        setCurUser({ username, email, favorites: [] });
        nav("/");
    }

    return (
        <main className="auth-page">
            <section className="auth-card">
                <p className="eyebrow">Create account</p>
                <h1>Register</h1>
                <form className="auth-form" onSubmit={handleRegister}>
                    <div className="field">
                        <label htmlFor="username">Username</label>
                        <input className="input" type="text" name="username" id="username" placeholder="Enter username..." autoComplete="name" required />
                    </div>

                    <div className="field">
                        <label htmlFor="email">Email</label>
                        <input className="input" type="email" name="email" id="email" placeholder="Enter email..." autoComplete="email" required />
                    </div>

                    <div className="field">
                        <label htmlFor="password">Password</label>
                        <input className="input" type="password" name="password" id="password" placeholder="Enter password..." autoComplete="new-password" minLength={8} required />
                    </div>

                    <button className="button" type="submit">Create account</button>

                    <p className="form-error" role="alert">{isError ? "An account with this email already exists." : ""}</p>

                    <p className="form-link">Already have an account? <Link to="/authorization">Sign in</Link></p>
                </form>
            </section>
        </main>
    );
}

export default Register;
