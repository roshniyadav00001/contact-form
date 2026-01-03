import { useState } from "react";
import axios from "axios";

export default function ContactForm({ reload }) {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", message: ""
  });
  const [msg, setMsg] = useState("");

  const isValid =
    form.name &&
    form.phone &&
    /\S+@\S+\.\S+/.test(form.email);

  const submitHandler = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/contacts", form);
    setMsg("Contact Added Successfully");
    setForm({ name: "", email: "", phone: "", message: "" });
    reload();
  };

  return (
    <form onSubmit={submitHandler}>
      <input placeholder="Name" value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Email" value={form.email}
        onChange={e => setForm({ ...form, email: e.target.value })} />
      <input placeholder="Phone" value={form.phone}
        onChange={e => setForm({ ...form, phone: e.target.value })} />
      <textarea placeholder="Message" value={form.message}
        onChange={e => setForm({ ...form, message: e.target.value })} />
      <button disabled={!isValid}>Submit</button>
     {msg && <p className="success">{msg}</p>}

    </form>
  );
}
