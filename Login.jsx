import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import { Form, Button } from "react-bootstrap";
import { useNavigate } from 'react-router-dom';



function Login() {
  const navigate = useNavigate()
  function submit(){
    navigate('/Home')
  }
  return (
    <div className="p-4" style={{ maxWidth: "400px", margin: "auto" }}>
      <h4 className="text-center mb-3">Login</h4>
      <Form onSubmit={submit}>
        <Form.Group className="mb-3" controlId="formEmail">
          <Form.Control type="email" placeholder="Email" required />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formPassword">
          <Form.Control type="password" placeholder="Password" required />
        </Form.Group>

        <div className="d-grid">
          <Button variant="primary" type="submit">
            Login
          </Button>
        </div>
      </Form>
    </div>
  );
}

export default Login;

