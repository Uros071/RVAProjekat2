import React, { useState, useEffect } from "react";
import _axios from "../axiosInstance"; // Axios instanca
import { Container, Row, Col, Table, Card } from "react-bootstrap";
import SingleSubject from "../components/SingleSubject.jsx";

const AllSubjects = () => {
    const [subjects, setSubjects] = useState([]); // Lista predmeta
    const [selectedSubject, setSelectedSubject] = useState(null); // Selektovani predmet

    // Funkcija za skraćivanje teksta
    const shortText = (text) => (text.length < 30 ? text : text.slice(0, 30) + "...");

    // Učitavanje predmeta pri prvom renderovanju
    useEffect(() => {
        const fetchSubjects = async () => {
            try {
                const response = await _axios.get("/api/subjects");
                console.log(response) // Logujemo podatke
                // Strict mode moze da doprinese duplom pozivu zbog identifikacije promena
                setSubjects(response.data); // Postavljamo podatke u state
            } catch (error) {
                console.error("Greška prilikom učitavanja predmeta:", error);
            }
        };

        fetchSubjects();
    }, []);

    return (
        <Container className="mt-4">
            <h1 className="text-center mb-4">Predmeti</h1>

            <Row>
                {/* Tabela sa predmetima */}
                <Col md={5}>
                    <Table striped bordered hover responsive>
                        <thead className="table-primary">
                        <tr>
                            <th>ID</th>
                            <th>Naslov</th>
                            <th>Sadržaj</th>
                        </tr>
                        </thead>
                        <tbody>
                        {subjects.map((subject) => (
                            <tr key={subject.id} onClick={() => setSelectedSubject(subject)} style={{ cursor: "pointer" }}>
                                <td>{subject.id}</td>
                                <td>{subject.title}</td>
                                <td>{shortText(subject.content)}</td>
                            </tr>
                        ))}
                        </tbody>
                    </Table>
                </Col>

                {/* Prikaz selektovanog predmeta */}

                <Col md={7}>
                    {/* null && string value = null */}
                    {/* !null && string value = string value */}
                    {/* false && string value = fa */}
                    {/* true && string value = string value */}
                    {selectedSubject && (
                        <SingleSubject subject={selectedSubject} />
                    )}
                </Col>
            </Row>
        </Container>
    );
};

export default AllSubjects;
