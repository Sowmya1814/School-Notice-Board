import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import NoticeService from "../services/NoticeService";
import { Navbar, Nav, Container, Card, Form, Button } from "react-bootstrap";
import "../Notice.css";

function EditNotice() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [notice, setNotice] = useState({
    noticeTitle: "",
    noticeContent: "",
    noticeDate: "",
    noticeCategory: ""
  });

  useEffect(() => {
    NoticeService.getNoticeById(id)
      .then((res) => {
        setNotice(res.data);
      })
      .catch((err) => console.error("Error fetching notice:", err));
  }, [id]);

  const handleChange = (e) => {
    setNotice({ ...notice, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    NoticeService.updateNotice(id, notice)
      .then(() => navigate("/view"))
      .catch((err) => console.error("Error updating notice:", err));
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
          <h2>Edit Notice</h2>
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
            <Button type="submit" variant="success" className="w-100">
              Update Notice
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

export default EditNotice;
