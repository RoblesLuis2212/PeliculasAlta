import { Card } from "react-bootstrap";
import CardPeliculas from "./CardPeliculas";
import { Row, Col } from "react-bootstrap";

const ListaPeliculas = () => {
  return (
    <section className="container border border-white mt-4">
      <div className="header bg-primary text-white border rounded py-3">
        <h4 className="text-center">Peliculas Disponibles</h4>
      </div>
      <Row>
        <Col sm={12} md={6} lg={4}>
          <CardPeliculas></CardPeliculas>
        </Col>
      </Row>
    </section>
  );
};

export default ListaPeliculas;
