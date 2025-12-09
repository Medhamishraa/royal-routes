import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { updateField, resetForm } from "../../redux/contactSlice";
import { Row, Col, Form, Button, Alert } from "react-bootstrap";
import "./ContactForm.css";

const ContactForm = () => {
  const formDetails = useSelector((state) => state.contact);
  const dispatch = useDispatch();
  const [buttonText, setButtonText] = useState("Send Message");
  const [status, setStatus] = useState({});

  const handleChange = (field, value) => {
    dispatch(updateField({ field, value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setButtonText("Sending...");
    try {
      const response = await fetch("http://localhost:5000/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json;charset=utf-8" },
        body: JSON.stringify(formDetails),
      });

      const result = await response.json();
      setButtonText("Send Message");

      if (result.code === 200) {
        setStatus({ success: true, message: "Thank you for reaching out!" });
        dispatch(resetForm());
      } else {
        setStatus({
          success: false,
          message: "Something went wrong. Try again later.",
        });
      }
    } catch {
      setButtonText("Send Message");
      setStatus({
        success: false,
        message: "Unable to send at the moment.",
      });
    }
  };

  return (
    <div classname = 'contactform'>
    <Form onSubmit={handleSubmit} className="contactform-wrapper bg-white shadow p-4 rounded">
      <Row className="mb-3">
        <Col sm={6}>
          <Form.Group controlId="firstName">
            <Form.Control
              type="text"
              placeholder="First Name"
              value={formDetails.firstName}
              onChange={(e) => handleChange("firstName", e.target.value)}
              className="contactform-input mb-3"
            />
          </Form.Group>
        </Col>
        <Col sm={6}>
          <Form.Group controlId="lastName">
            <Form.Control
              type="text"
              placeholder="Last Name"
              value={formDetails.lastName}
              onChange={(e) => handleChange("lastName", e.target.value)}
              className="contactform-input mb-3"
            />
          </Form.Group>
        </Col>
        <Col sm={6}>
          <Form.Group controlId="email">
            <Form.Control
              type="email"
              placeholder="Email"
              value={formDetails.email}
              onChange={(e) => handleChange("email", e.target.value)}
              className="contactform-input mb-3"
            />
          </Form.Group>
        </Col>
        <Col sm={6}>
          <Form.Group controlId="phone">
            <Form.Control
              type="tel"
              placeholder="Phone"
              value={formDetails.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              className="contactform-input mb-3"
            />
          </Form.Group>
        </Col>
        <Col xs={12}>
          <Form.Group controlId="message">
            <Form.Control
              as="textarea"
              rows={5}
              placeholder="Your Message"
              value={formDetails.message}
              onChange={(e) => handleChange("message", e.target.value)}
              className="contactform-textarea mb-3"
            />
          </Form.Group>
        </Col>
        <Col xs={12} className="text-center">
          <Button type="submit" variant="primary" className="contactform-button px-5 py-2">
            {buttonText}
          </Button>
        </Col>
        {status.message && (
          <Col xs={12} className="mt-3">
            <Alert variant={status.success ? "success" : "danger"} className="contactform-alert">
              {status.message}
            </Alert>
          </Col>
        )}
      </Row>
    </Form>
    </div>
  );
};

export default ContactForm;
