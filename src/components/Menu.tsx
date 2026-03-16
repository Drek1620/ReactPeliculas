import { NavLink } from "react-router";

export default function Menu() {
    return(
        <nav className="navbar navbar-expand-lg bg-body-tertiary">
            <div className="container-fluid">
                <NavLink className="navbar-brand" to="/">Peliculas</NavLink>
                <div className="collapse navbar-collapse">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                    <li className="nav-item">
                            <NavLink className="nav-link" to="/genre">Genre</NavLink>
                    </li>
                    <li className="nav-item">
                            <NavLink className="nav-link" to="/actors">Actors</NavLink>
                    </li> 
                    <li className="nav-item">
                            <NavLink className="nav-link" to="/cinema">Cinemas</NavLink>
                    </li>
                    <li className="nav-item">
                            <NavLink className="nav-link" to="/movies">Movies</NavLink>
                    </li> 
                    </ul>
                </div>
            </div>
        </nav>
    )
}