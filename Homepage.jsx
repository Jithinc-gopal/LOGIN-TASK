import React from 'react'
import { Container, Navbar, Nav, Button } from "react-bootstrap";

function Home() {
  return (
    <>
      {/* Navbar */}
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand href="#">MyApp</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link href="#">Home</Nav.Link>
              <Nav.Link href="#">About</Nav.Link>
              <Nav.Link href="#">Contact</Nav.Link>
              <Button variant="outline-light" className="ms-2">
                Logout
              </Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Content */}
      <Container className="text-center mt-5">
        <h1>Welcome to MyApp 🎉</h1>
        <p className="lead">
          This is the home page. You have successfully logged in or registered.
        </p>
        <Button variant="primary" size="lg">
          Get Started
        </Button>
      </Container>
    </>
  );
}

export default Home;
