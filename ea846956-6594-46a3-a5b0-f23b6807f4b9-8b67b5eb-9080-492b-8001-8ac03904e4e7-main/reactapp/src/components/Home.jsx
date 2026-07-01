import React from "react";
import { Link } from "react-router-dom";
import { Navbar, Nav, Container, Card } from "react-bootstrap";
import "../Notice.css";

function Home() {
  return (
    <div className="page-container">
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container fluid>
          <Navbar.Brand as={Link} to="/">Online Notice Board</Navbar.Brand>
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
        <Card className="notice-card text-center">
          <h2>Welcome to the School Notice Board</h2>
          <p className="mt-3">
            Manage all school notices easily.  
            You can <strong>add, edit, view, or delete</strong> notices.
          </p>
        </Card>
      </Container>

      <footer>
        <Container>
          <p className="mb-0">© {new Date().getFullYear()} Online Notice Board</p>
        </Container>
      </footer>
    </div>
  );
}

export default Home;
