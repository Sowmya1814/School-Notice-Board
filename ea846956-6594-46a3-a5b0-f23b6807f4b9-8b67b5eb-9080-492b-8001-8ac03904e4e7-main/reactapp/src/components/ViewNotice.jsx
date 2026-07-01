import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import NoticeService from "../services/NoticeService";
import { Navbar, Nav, Container, Card, Button } from "react-bootstrap";
import "../Notice.css";

function ViewNotices() {
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    loadNotices();
  }, []);

  const loadNotices = () => {
    NoticeService.getAllNotices()
      .then((res) => setNotices(res.data))
      .catch((err) => console.error("Error fetching notices:", err));
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this notice?")) {
      NoticeService.deleteNotice(id)
        .then(() => loadNotices()) // refresh after delete
        .catch((err) => console.error("Failed to delete notice:", err));
    }
  };

  return (
    <div className="page-container">
      <div className="text-center bg-dark text-white py-3">
        <h2 className="mb-0">SCHOOL NOTICE BOARD</h2>
      </div>
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container fluid className="justify-content-center">
          <Nav>
            <Nav.Link as={Link} to="/home">Home</Nav.Link>
            <Nav.Link as={Link} to="/add">Add Notice</Nav.Link>
            <Nav.Link as={Link} to="/view">View Notices</Nav.Link>
            <Nav.Link as={Link} to="/login">Login</Nav.Link>
            <Nav.Link as={Link} to="/register">Register</Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      <Container className="page-content">
        <h2 className="text-center mb-4">All Notices</h2>
        {notices.length === 0 ? (
          <p className="text-center text-muted">No notices available</p>
        ) : (
          notices.map((notice) => (
            <Card className="mb-3 p-3" key={notice.id}>
              <h4>{notice.noticeTitle}</h4>
              <p>{notice.noticeContent}</p>
              <p><strong>Date:</strong> {notice.noticeDate}</p>
              <p><strong>Category:</strong> {notice.noticeCategory}</p>
              <div className="d-flex justify-content-end gap-2">
                <Button
                  as={Link}
                  to={`/edit/${notice.id}`}
                  variant="warning"
                  size="sm"
                >
                  Edit
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => handleDelete(notice.id)}
                >
                  Delete
                </Button>
              </div>
            </Card>
          ))
        )}
      </Container>

      <footer>
        <Container className="text-center py-3">
          <p className="mb-0">
            <Link to="/about" className="footer-link">About Us</Link>
          </p>
          <p className="mb-0">© {new Date().getFullYear()} School Notice Board</p>
        </Container>
      </footer>
    </div>
  );
}

export default ViewNotices;


// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import NoticeService from "../services/NoticeService";
// import { Navbar, Nav, Container, Card, Table, Button, Alert } from "react-bootstrap";
// import "../Notice.css";

// function ViewNotice() {
//   const [notices, setNotices] = useState([]);

//   useEffect(() => {
//     fetchNotices();
//   }, []);

//   const fetchNotices = () => {
//     NoticeService.getAllNotices()
//       .then((res) => setNotices(res.data))
//       .catch((err) => console.error("Error fetching notices:", err));
//   };

//   const deleteNotice = (id) => {
//     NoticeService.deleteNotice(id)
//       .then(() => fetchNotices())
//       .catch((err) => console.error("Error deleting notice:", err));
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
//           <h2>All Notices</h2>
//           {notices.length === 0 ? (
//             <Alert variant="warning">No notices available</Alert>
//           ) : (
//             <Table striped bordered hover responsive className="notice-table">
//               <thead>
//                 <tr>
//                   <th>#</th>
//                   <th>Title</th>
//                   <th>Description</th>
//                   <th>Date</th>
//                   <th>Category</th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {notices.map((notice, index) => (
//                   <tr key={notice.noticeId}>
//                     <td>{index + 1}</td>
//                     <td>{notice.noticeTitle}</td>
//                     <td>{notice.noticeContent}</td>
//                     <td>{notice.noticeDate}</td>
//                     <td>{notice.noticeCategory}</td>
//                     <td>
//                       <Link to={`/edit/${notice.noticeId}`}>
//                         <Button variant="warning" size="sm" className="me-2">Edit</Button>
//                       </Link>
//                       <Button variant="danger" size="sm" onClick={() => deleteNotice(notice.noticeId)}>Delete</Button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </Table>
//           )}
//         </Card>
//       </Container>

//       <footer>
//         <Container>
//           <p className="mb-0">© {new Date().getFullYear()} School Notice Board</p>
//         </Container>
//       </footer>
//     </div>
//   );
// }

// export default ViewNotice;

