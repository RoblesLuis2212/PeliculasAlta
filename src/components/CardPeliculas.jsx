import React from "react";
import { Card } from "react-bootstrap";
import Button from "react-bootstrap/Button";

const CardPeliculas = () => {
  return (
    <Card className="mt-3">
      <Card.Header>
        <h5 className="text-center">Titulo Pelicula</h5>
      </Card.Header>
      <Card.Body className="d-flex flex-column justify-content-center align-items-center">
        <img
          src="https://i.pinimg.com/736x/75/1f/54/751f5482facac19cff49ca5e0a0861cf.jpg"
          alt="portada pelicula"
          className="portadaPelicula"
        />
        <div className="informacion mt-2">
          <p>
            <strong>Descripcion:</strong> Hacer una joda sale mal
          </p>
          <p>
            <strong>Genero:</strong> Drama
          </p>
        </div>
      </Card.Body>
      <Button varaint="warning">Eliminar</Button>
    </Card>
  );
};

export default CardPeliculas;
