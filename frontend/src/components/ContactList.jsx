import axios from "axios";

export default function ContactList({ contacts, reload }) {
    const deleteContact = async (id) => {
        await axios.delete("http://localhost:5000/api/contacts/" + id);
        reload();
    };

    return (
        <table border="1" width="100%">
            <thead>
                <tr>
                    <th>Name</th><th>Email</th><th>Phone</th><th>Action</th>
                </tr>
            </thead>
            <tbody>
                {contacts.map(c => (
                    <tr key={c._id}>
                        <td>{c.name}</td>
                        <td>{c.email}</td>
                        <td>{c.phone}</td>
                        <td>
                            <button className="delete-btn" onClick={() => deleteContact(c._id)}>
                                Delete
                            </button>

                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
