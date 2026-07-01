import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import NoticeService from "../services/NoticeService";
import { Navbar, Nav, Container, Card, Form, Button, Alert } from "react-bootstrap";
import "../Notice.css";

function AddNotice() {
  const [notice, setNotice] = useState({
    noticeTitle: "",
    noticeContent: "",
    noticeDate: "",
    noticeCategory: ""
  });

  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setNotice({ ...notice, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      noticeTitle: notice.noticeTitle,
      noticeContent: notice.noticeContent,
      noticeDate: notice.noticeDate,
      noticeCategory: notice.noticeCategory
    };

    NoticeService.addNotice(payload)
      .then(() => {
        setMessage("Notice added successfully!");
        navigate("/view");
      })
      .catch(() => setMessage("Failed to add notice."));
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
          <h2>Add New Notice</h2>
          {message && <Alert variant="info">{message}</Alert>}
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Title</Form.Label>
              <Form.Control
                type="text"
                name="noticeTitle"
                value={notice.noticeTitle}
                onChange={handleChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="noticeContent"
                value={notice.noticeContent}
                onChange={handleChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Date</Form.Label>
              <Form.Control
                type="date"
                name="noticeDate"
                value={notice.noticeDate}
                onChange={handleChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Category</Form.Label>
              <Form.Control
                type="text"
                name="noticeCategory"
                value={notice.noticeCategory}
                onChange={handleChange}
                required
              />
            </Form.Group>
            <Button type="submit" variant="primary" className="w-100">
              Add Notice
            </Button>
          </Form>
        </Card>
      </Container>

      <footer>
        <Container>
          <p className="mb-0">© {new Date().getFullYear()} School Notice Board</p>
        </Container>
      </footer>
    </div>
  );
}

export default AddNotice;
