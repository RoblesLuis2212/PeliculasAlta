import React from "react";
import { Card } from "react-bootstrap";
import Button from "react-bootstrap/Button";

const CardPeliculas = ({ pelicula, borrarPelicula }) => {
  return (
    <Card className="mt-3 h-100">
      <Card.Header>
        <h5 className="text-center">{pelicula.nombrePelicula}</h5>
      </Card.Header>
      <Card.Body className="d-flex flex-column justify-content-center align-items-center">
        <img
          src={pelicula.portada}
          alt="portada pelicula"
          className="portadaPelicula"
        />
        <div className="informacion mt-2">
          <p>
            <strong>Descripcion:</strong> {pelicula.descripcionPelicula}
          </p>
          <p>
            <strong>Genero:</strong> {pelicula.generoPelicula}
          </p>
        </div>
      </Card.Body>
      <Button
        varaint="warning"
        className="mx-4 mb-4"
        onClick={() => borrarPelicula(pelicula.nombrePelicula)}
      >
        Eliminar
      </Button>
    </Card>
  );
};

export default CardPeliculas;
