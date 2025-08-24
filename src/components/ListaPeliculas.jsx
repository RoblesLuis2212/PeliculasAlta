import { Card } from "react-bootstrap";
import CardPeliculas from "./CardPeliculas";
import { Row, Col } from "react-bootstrap";

const ListaPeliculas = ({ peliculas, borrarPelicula }) => {
  return (
    <section className="container mt-4 mb-4">
      <div className="header bg-primary text-white border rounded py-3">
        <h4 className="text-center">
          {peliculas.length === 0
            ? "No hay peliculas disponibles"
            : "Peliculas Disponibles"}
        </h4>
      </div>
      <Row>
        {peliculas.map((peli, index) => (
          <Col sm={12} md={6} lg={4} key={index} className="mt-3">
            <CardPeliculas
              pelicula={peli}
              borrarPelicula={borrarPelicula}
            ></CardPeliculas>
          </Col>
        ))}
      </Row>
    </section>
  );
};

export default ListaPeliculas;
