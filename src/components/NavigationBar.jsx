import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {isAuthenticated, logout} from "../auth.js";

const NavigationBar = () => {
    const location = useLocation();  // Dobijamo trenutnu rutu
    const navigate = useNavigate();  // Funkcija za navigaciju između stranica

    return (
        <Navbar bg="primary" variant="dark" expand="lg">
            <Container>
                {/* Link do početne stranice, Brand je poput Home page-a */}
                <Navbar.Brand as={Link} to="/">Web Programiranje</Navbar.Brand>

                {/* Dugme za prikazivanje menija na manjim ekranima */}
                <Navbar.Toggle aria-controls="basic-navbar-nav" />

                {/* Glavni meni */}
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        {/* Linkovi ka različitim sekcijama */}
                        <Nav.Link as={Link} to="/" className={location.pathname === "/" ? "active" : ""}>
                            Home
                        </Nav.Link>
                        <Nav.Link as={Link} to="/subjects" className={location.pathname === "/subjects" ? "active" : ""}>
                            All Subjects
                        </Nav.Link>
                    </Nav>

                    {isAuthenticated() ? (
                        <Button variant="danger" onClick={() => logout(navigate)}>Logout</Button>
                    ) : (
                        <Button variant="success" as={Link} to="/login">Login</Button>
                    )}
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default NavigationBar;
