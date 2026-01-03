import { useEffect, useState } from "react";
import axios from "axios";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";

export default function App() {
  const [contacts, setContacts] = useState([]);

  const loadContacts = async () => {
    const res = await axios.get("http://localhost:5000/api/contacts");
    setContacts(res.data);
  };

  useEffect(() => {
    loadContacts();
  }, []);

  return (
    <div className="container">
      <h2>Contact Management App</h2>

      <div className="card">
        <ContactForm reload={loadContacts} />
      </div>

      <div className="card">
        <ContactList contacts={contacts} reload={loadContacts} />
      </div>
    </div>
  );
}
