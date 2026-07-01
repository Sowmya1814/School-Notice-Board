import React from "react";
import { Container, Card, Form, Button } from "react-bootstrap";
import "../Notice.css";

function Register() {
  return (
    <div className="page-container">
      <Container className="page-content">
        <Card className="notice-card">
          <h2>Register</h2>
          <Form>
            <Form.Group className="mb-3" controlId="formBasicName">
              <Form.Label>Full Name</Form.Label>
              <Form.Control type="text" placeholder="Enter full name" />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicEmail">
              <Form.Label>Email address</Form.Label>
              <Form.Control type="email" placeholder="Enter email" />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Password</Form.Label>
              <Form.Control type="password" placeholder="Password" />
            </Form.Group>

            <Button type="submit" className="btn-register w-100">
              Register
            </Button>
          </Form>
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

export default Register;


// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { Navbar, Nav, Container, Card, Form, Button, Alert } from "react-bootstrap";
// import "../Notice.css";

// function Register() {
//   const [user, setUser] = useState({ name: "", email: "", password: "" });
//   const [message, setMessage] = useState("");
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setUser({ ...user, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setMessage("Registration successful!");
//     navigate("/login");
//   };

//   return (
//     <div className="page-container">
//       <Navbar bg="dark" variant="dark" expand="lg">
//         <Container fluid>
//           <Navbar.Brand as={Link} to="/">School Notice Board</Navbar.Brand>
//           <Nav className="ms-auto">
//             <Nav.Link as={Link} to="/add">Add Notice</Nav.Link>
//             <Nav.Link as={Link} to="/view">View Notices</Nav.Link>
//             <Nav.Link as={Link} to="/edit">Edit Notice</Nav.Link>
//             <Nav.Link as={Link} to="/delete">Delete Notice</Nav.Link>
//             <Nav.Link as={Link} to="/login">Login</Nav.Link>
//             <Nav.Link as={Link} to="/register">Register</Nav.Link>
//           </Nav>
//         </Container>
//       </Navbar>

//       <Container className="page-content">
//         <Card className="notice-card">
//           <h2>Register</h2>
//           {message && <Alert variant="info">{message}</Alert>}
//           <Form onSubmit={handleSubmit}>
//             <Form.Group className="mb-3">
//               <Form.Label>Name</Form.Label>
//               <Form.Control
//                 type="text"
//                 name="name"
//                 value={user.name}
//                 onChange={handleChange}
//                 required
//               />
//             </Form.Group>
//             <Form.Group className="mb-3">
//               <Form.Label>Email</Form.Label>
//               <Form.Control
//                 type="email"
//                 name="email"
//                 value={user.email}
//                 onChange={handleChange}
//                 required
//               />
//             </Form.Group>
//             <Form.Group className="mb-3">
//               <Form.Label>Password</Form.Label>
//               <Form.Control
//                 type="password"
//                 name="password"
//                 value={user.password}
//                 onChange={handleChange}
//                 required
//               />
//             </Form.Group>
//             <Button type="submit" variant="success" className="w-100">Register</Button>
//           </Form>
//         </Card>
//       </Container>
//     </div>
//   );
// }

// export default Register;

