import React from 'react';
import { Card } from 'react-bootstrap';

//Props je objekat koji sadrži sve prosleđene vrednosti (properties)
const SingleSubject = (props) => {
    const { title, content } = props.subject;

    return (
        <Card className="subject-card">
            <Card.Body>
                <Card.Title>Predmet: {title}</Card.Title>
                <Card.Subtitle className="mb-2 text-muted">Opis:</Card.Subtitle>
                <Card.Text>{content}</Card.Text>
            </Card.Body>
        </Card>
    );
};

export default SingleSubject;