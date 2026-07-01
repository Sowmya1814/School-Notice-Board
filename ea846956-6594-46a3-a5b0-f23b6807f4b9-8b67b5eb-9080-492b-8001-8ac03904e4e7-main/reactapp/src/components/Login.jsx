import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Navbar, Nav, Container, Card, Form, Button, Alert } from "react-bootstrap";
import "../Notice.css";

function Login() {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (credentials.email === "admin@gmail.com" && credentials.password === "admin") {
      setMessage("Login successful!");
      navigate("/view");
    } else {
      setMessage("Invalid credentials. Try again.");
    }
  };

  return (
    <div className="page-container">
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container fluid>
          <Navbar.Brand as={Link} to="/">School Notice Board</Navbar.Brand>
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/add">Add Notice</Nav.Link>
            <Nav.Link as={Link} to="/view">View Notices</Nav.Link>
            <Nav.Link as={Link} to="/edit">Edit Notice</Nav.Link>
            <Nav.Link as={Link} to="/delete">Delete Notice</Nav.Link>
            <Nav.Link as={Link} to="/login">Login</Nav.Link>
            <Nav.Link as={Link} to="/register">Register</Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      <Container className="page-content">
        <Card className="notice-card">
          <h2>Login</h2>
          {message && <Alert variant="info">{message}</Alert>}
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={credentials.email}
                onChange={handleChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                name="password"
                value={credentials.password}
                onChange={handleChange}
                required
              />
            </Form.Group>
            <Button type="submit" variant="primary" className="w-100">Login</Button>
          </Form>
        </Card>
      </Container>
    </div>
  );
}

export default Login;
