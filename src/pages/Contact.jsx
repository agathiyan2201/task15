import { useRef, useState } from "react";

function Contact() {
  const nameRef = useRef();

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      setError("Please fill all fields");
      setSuccess("");
      return;
    }

    if (!form.email.includes("@")) {
      setError("Please enter a valid email");
      setSuccess("");
      return;
    }

    setError("");
    setSuccess("Message sent successfully!");

    setForm({
      name: "",
      email: "",
      message: "",
    });

    nameRef.current.focus();
  }

  return (
    <div className="form-page">

      <h1>Contact Us</h1>

      <form onSubmit={handleSubmit}>

        <input
          ref={nameRef}
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
        />

        <textarea
          name="message"
          placeholder="Your Message"
          value={form.message}
          onChange={handleChange}
        />

        {error && (
          <p className="error">
            {error}
          </p>
        )}

        {success && (
          <p className="success">
            {success}
          </p>
        )}

        <button type="submit">
          Send Message
        </button>

      </form>

    </div>
  );
}

export default Contact;