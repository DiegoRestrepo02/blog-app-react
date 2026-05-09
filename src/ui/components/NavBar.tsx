import { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import { UserContext } from "../../contexts/UserContext";

export const NavBar = () => {
    const context = useContext(UserContext);

    if (!context) {
        throw new Error("UserContext must be used within UserProvider");
    }

    const { user, setUser } = context;

    const onBtnLogin = () => {
        setUser({
            logged: true,
            email: "losnoob29@gmail.com",
            name: "Diego Restrepo"
        });
    };

    return (
        <>
            <nav className="navbar navbar-expand-lg bg-body-tertiary">
                <div className="container-fluid">
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarText" aria-controls="navbarText" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarText">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <Link className="nav-link active" aria-current="page" to="/">Home</Link>
                            </li>
                            <li className="nav-item">
                                <NavLink className="nav-link" to="/about-us">About Us</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className="nav-link" to="/contact-us">Contact Us</NavLink>
                            </li>
                        </ul>
                        {
                            !user.logged && (
                                <div className="d-flex" role="search">
                                    <button className="btn btn-sm btn-success" type="button" onClick={onBtnLogin}>Log in</button>
                                </div>
                            )
                        }
                        {
                            user.logged && (
                                <div className="d-flex" role="search">
                                    <span>{`${user.name} (${user.email})`}</span>
                                </div>
                            )
                        }
                    </div>
                </div>
            </nav>
        </>
    )
};