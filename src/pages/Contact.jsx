import { useState } from "react";

// Render the contact form and manage its input state.
function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  // Keep the form state in sync with the edited field.
  function handleChange(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    });
  }

  // Acknowledge the submission and clear the form.
  function handleSubmit(event) {
    event.preventDefault();

    alert("Thank you for contacting us!");

    setForm({
      name: "",
      email: "",
      message: ""
    });
  }

  return (
    <div className="contact">

      <h1>Contact Us</h1>

      <form onSubmit={handleSubmit}>

        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          value={form.message}
          onChange={handleChange}
          required
        />

        <button type="submit">Send Message</button>

      </form>

    </div>
  );
}

export default Contact;