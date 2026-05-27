import './App.css';
import {BrowserRouter as Router, Routes, Route, Navigate} from "react-router-dom";
import NavigationBar from "./components/NavigationBar";
import {lazy, Suspense, useEffect, useState} from "react";
import {Spinner} from "react-bootstrap";
import {isAuthenticated} from "./auth.js";

// Layz-loading je tehnika koja omogucuje da se komponente ucitavaju samo kada su potrebne, npr. kada se pogodi ruta
// Ovo znaci da se komponente ucitavaju asinhrono, sto znaci da se ucitavaju u pozadini
const HomePage = lazy(() => import("./pages/HomePage"));
const AllSubjects = lazy(() => import("./pages/AllSubjects"));
const LoginPage = lazy(() => import("./pages/LoginPage"));


/**Ovo je privatna ruta koja proverava da li je korisnik prijavljen tako
 element je komponenta koju želimo da prikažemo ako je korisnik prijavljen
 ako je false onda korisnika preusmeravamo na login stranicu */
const PrivateRoute = ({element}) => {
    return isAuthenticated() ? element : <Navigate to="/login"/>;
};

function App() {
    const [currentDate, setCurrentDate] = useState('');

    useEffect(() => {
        const date = new Date();                        //padStart dodaje nule ispred broj dok ne bude duzina 2
        const formattedDate = `${String(date.getDate()).padStart(2, '0')}.${String(date.getMonth() + 1).padStart(2, '0')}.${date.getFullYear()}`;
        setCurrentDate(formattedDate);
    }, []);

    return (
        <>
            <div className="App">
                <Router>
                    <div className="app-container">
                        <NavigationBar/>
                        <main className="main-content">
                            {/* Suspense je komponenta koja omogucuje da se nesto izvrsi dok se ne ucta strana.
                             Kod nas je to Spinner komponenta (kruzic) */}
                            <Suspense fallback={<Spinner animation="border" role="status">
                                <span className="visually-hidden">Loading...</span>
                            </Spinner>}>
                                <Routes>
                                    {/* Kada se pogodi ruta prikazuje se komponenta (element) koja odgovara ruti */}
                                    <Route path="/" element={<HomePage/>}/>
                                    <Route path="/login" element={<LoginPage/>}/>
                                    {/* PrivateRoute je komponenta koja proverava da li je korisnik prijavljen */}
                                    <Route path="/subjects" element={<PrivateRoute element={<AllSubjects/>}/>}/>
                                </Routes>
                            </Suspense>
                        </main>
                    </div>
                </Router>
            </div>

            <h4>Računarski Fakultet</h4>
            <p>{currentDate}</p>
        </>
    );
}

export default App;
