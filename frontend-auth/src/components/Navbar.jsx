import { Link } from "react-router-dom";
import "../styles/navbar.css"

export default function Navbar() {
    return (
        <nav className="navbar">
            <Link to="/">HOME</Link>
            <Link to="/adm">ADM</Link>
            <Link to="/contatos">CONTATOS</Link>
        </nav>
    );
}