import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import NoticeService from "../services/NoticeService";
import { Navbar, Nav, Container, Card, Button, Alert } from "react-bootstrap";
import "../Notice.css";

function DeleteNotice() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [notice, setNotice] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    NoticeService.getNoticeById(id)
      .then((res) => setNotice(res.data))
      .catch((err) => console.error("Error fetching notice:", err));
  }, [id]);

  const handleDelete = () => {
    NoticeService.deleteNotice(id)
      .then(() => {
        setMessage("Notice deleted successfully!");
        setTimeout(() => navigate("/view"), 1500);
      })
      .catch(() => setMessage("Failed to delete notice."));
  };

  if (!notice) return <p>Loading...</p>;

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
        <Card className="notice-card text-center">
          <h2>Delete Notice</h2>
          {message && <Alert variant={message.includes("failed") ? "danger" : "success"}>{message}</Alert>}
          <p><strong>Title:</strong> {notice.noticeTitle}</p>
          <p><strong>Description:</strong> {notice.noticeContent}</p>
          <p><strong>Date:</strong> {notice.noticeDate}</p>
          <p><strong>Category:</strong> {notice.noticeCategory}</p>
          <Button variant="danger" className="w-100" onClick={handleDelete}>
            Delete Notice
          </Button>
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

export default DeleteNotice;
