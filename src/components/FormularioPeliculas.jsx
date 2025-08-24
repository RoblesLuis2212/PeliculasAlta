import { Card, Container } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import { Form, Row, Col } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import ListaPeliculas from "./ListaPeliculas";

const FormularioPeliculas = () => {
  //Logica del componente
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const peliculasLocalStorage =
    JSON.parse(localStorage.getItem("movieKey")) || [];

  const [peliculas, setPeliculas] = useState(peliculasLocalStorage);

  useEffect(() => {
    localStorage.setItem("moviekey", JSON.stringify(peliculas));
  }, [peliculas]);

  const postValidacion = (data) => {
    setPeliculas([...peliculas, data]);
    reset();
  };

  const borrarPelicula = (nombrePelicula) => {
    const filtrarNombre = peliculas.filter(
      (itemPelicula) => itemPelicula.nombrePelicula != nombrePelicula
    );
    setPeliculas(filtrarNombre);
  };

  return (
    <>
      <section className="container mt-5">
        <Card className="shadow">
          <Card.Header className="py-3">
            <h4 className="text-center">Ingresa tu pelicula preferida!</h4>
          </Card.Header>
          <Card.Body>
            <Form onSubmit={handleSubmit(postValidacion)}>
              {/*nombre de la pelicula*/}
              <Form.Group as={Row} className="mb-3" controlId="nombrePelicula">
                <Form.Label column sm={3}>
                  Nombre de pelicula:
                </Form.Label>
                <Col sm={9}>
                  <Form.Control
                    type="text"
                    placeholder="ej: El Titanic"
                    {...register("nombrePelicula", {
                      required: "el nombre de la pelicula es un dato requerido",
                      minLength: {
                        value: 4,
                        message:
                          "el nombre de la pelicula debe contener minimo 4 caracteres",
                      },
                      maxLength: {
                        value: 50,
                        message:
                          "el nombre de la pelicula debe contener maximo 50 caracteres",
                      },
                    })}
                  ></Form.Control>
                  <Form.Text className="text-danger">
                    {errors.nombrePelicula?.message}
                  </Form.Text>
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
                    {...register("descripcionPelicula", {
                      required:
                        "la descripcion de la pelicula es un dato requerido",
                      minLength: {
                        value: 10,
                        message:
                          "el campo descripcion debe contener minimo 10 caracteres",
                      },
                      maxLength: {
                        value: 70,
                        message:
                          "el campo descripcion debe contener maximo 70 caracteres",
                      },
                    })}
                  ></Form.Control>
                  <Form.Text className="text-danger">
                    {errors.descripcionPelicula?.message}
                  </Form.Text>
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
                    {...register("generoPelicula", {
                      required: "el genero de la pelicula es un dato requerido",
                      minLength: {
                        value: 5,
                        message:
                          "el campo genero debe contener minimo 5 caracteres",
                      },
                      maxLength: {
                        value: 20,
                        message:
                          "el campo genero debe contener maximo 20 caracteres",
                      },
                    })}
                  ></Form.Control>
                  <Form.Text className="text-danger">
                    {errors.generoPelicula?.message}
                  </Form.Text>
                </Col>
              </Form.Group>
              {/* URL portada pelicula */}
              <Form.Group as={Row} className="mb-3" controlId="portadaPelicula">
                <Form.Label column sm={3}>
                  Portada (Opcional):
                </Form.Label>
                <Col sm={9}>
                  <Form.Control
                    type="text"
                    placeholder="ej: ingresa una URL"
                    {...register("portada", {
                      pattern: {
                        value: /^(https?:\/\/.*\.(?:png|jpg|jpeg|gif|webp))$/i,
                        message: "la URL ingresada es invalida",
                      },
                    })}
                  ></Form.Control>
                  <Form.Text className="text-danger">
                    {errors.portadaPelicula?.message}
                  </Form.Text>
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
      <ListaPeliculas
        peliculas={peliculas}
        borrarPelicula={borrarPelicula}
      ></ListaPeliculas>
    </>
  );
};

export default FormularioPeliculas;
