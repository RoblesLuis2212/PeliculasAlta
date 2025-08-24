import { Card, Container } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import { Form, Row, Col } from "react-bootstrap";

const FormularioPeliculas = () => {
  return (
    <section className="container mt-5">
      <Card className="shadow">
        <Card.Header className="py-3">
          <h4 className="text-center">Ingresa tu pelicula preferida!</h4>
        </Card.Header>
        <Card.Body>
          <Form>
            {/*nombre de la pelicula*/}
            <Form.Group as={Row} className="mb-3" controlId="nombrePelicula">
              <Form.Label column sm={3}>
                Nombre de pelicula:
              </Form.Label>
              <Col sm={9}>
                <Form.Control
                  type="text"
                  placeholder="ej: El Titanic"
                ></Form.Control>
              </Col>
            </Form.Group>
            {/* descripcion de la pelicula */}
            <Form.Group
              as={Row}
              className="mb-3"
              controlId="descripcionPelicula"
            >
              <Form.Label column sm={3}>
                Descripcion:
              </Form.Label>
              <Col sm={9}>
                <Form.Control
                  type="text"
                  placeholder="ej: el barco que se hunde"
                ></Form.Control>
              </Col>
            </Form.Group>
            {/* genero de la pelicula */}
            <Form.Group as={Row} className="mb-3" controlId="generoPelicula">
              <Form.Label column sm={3}>
                Genero:
              </Form.Label>
              <Col sm={9}>
                <Form.Control
                  type="text"
                  placeholder="ej: drama"
                ></Form.Control>
              </Col>
            </Form.Group>

            <div className="text-center mt-4">
              <Button variant="primary" type="submit">
                Agregar
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </section>
  );
};

export default FormularioPeliculas;
