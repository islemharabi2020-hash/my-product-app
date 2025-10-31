import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col, Card, Button, Navbar, Form, FormControl } from "react-bootstrap";

const firstName = "Islem";

const products = [
  {
    name: "Smartphone X",
    price: "$799",
    description: "A high-end smartphone with amazing features and elegant design.",
    image: "/iphone-card-40-17pro.jpg",
  },
  {
    name: "Smartphone Z Pro",
    price: "$899",
    description: "A sleek and powerful phone with AI-enhanced camera and fast charging.",
    image: "/galaxy-s25-ultra.jpg",
  },
  {
    name: "Smartphone Ultra Max",
    price: "$999",
    description: "Premium build quality and next-gen performance for tech lovers.",
    image: "/infinix.webp",
  },
];

function App() {
  return (
    <div
      style={{
        background: "linear-gradient(135deg, #1f1c2c 0%, #928dab 100%)",
        minHeight: "100vh",
        color: "#fff",
      }}
    >
      {/* Modern Navbar */}
      <Navbar
        expand="lg"
        className="px-4 py-3"
        style={{
          background: "rgba(255,255,255,0.1)",
          backdropFilter: "blur(10px)",
          borderBottom: "1px solid rgba(255,255,255,0.2)",
        }}
      >
        <Navbar.Brand className="fw-bold text-white fs-3">Islem Store</Navbar.Brand>
        <Form className="d-flex ms-auto">
          <FormControl
            type="search"
            placeholder="Search product..."
            className="me-2 rounded-pill px-3"
            style={{ border: "none" }}
          />
          <Button
            variant="outline-light"
            className="rounded-pill px-3"
          >
            🔍
          </Button>
        </Form>
      </Navbar>

      {/* Product Section */}
      <Container className="py-5">
        <h2 className="text-center fw-bold mb-5">🌟 Modern Smartphone Collection 🌟</h2>
        <Row className="justify-content-center g-4">
          {products.map((product, index) => (
            <Col md={4} key={index}>
              <Card
                className="text-center border-0 shadow-lg"
                style={{
                  borderRadius: "25px",
                  background: "rgba(255,255,255,0.15)",
                  backdropFilter: "blur(15px)",
                  color: "#fff",
                  transition: "0.3s ease",
                }}
              >
                <Card.Img
                  variant="top"
                  src={product.image}
                  alt={product.name}
                  style={{
                    height: "250px",
                    objectFit: "cover",
                    borderTopLeftRadius: "25px",
                    borderTopRightRadius: "25px",
                  }}
                />
                <Card.Body>
                  <Card.Title className="fw-bold fs-4">{product.name}</Card.Title>
                  <Card.Text className="text-info fw-semibold fs-5">{product.price}</Card.Text>
                  <Card.Text className="text-light small">{product.description}</Card.Text>
                  <div className="d-flex justify-content-center gap-3 mt-3">
                    <Button
                      variant="light"
                      className="rounded-pill px-4 fw-semibold"
                      style={{ color: "#1f1c2c" }}
                    >
                      🛒 Buy Now
                    </Button>
                    <Button
                      variant="outline-light"
                      className="rounded-pill px-4 fw-semibold"
                    >
                      ❤️ Wishlist
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        <div className="text-center mt-5">
          <h4 className="fw-semibold text-light">Hello, {firstName}!</h4>
        </div>
      </Container>
    </div>
  );
}

export default App;
