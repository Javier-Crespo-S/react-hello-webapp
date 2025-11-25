import { useParams, useNavigate } from "react-router-dom";
import { useContacts } from "../context/ContactsContext";
import { useState } from "react";

export const Edit_Profile = () => {
  const { id } = useParams();               // ← index del contacto
  const { contacts, updateContact } = useContacts();
  const navigate = useNavigate();

  const contactToEdit = contacts[id];        // ← contacto actual

  const [contact, setContact] = useState({ ...contactToEdit });

  const saveChanges = () => {
    updateContact(id, contact);              // ← actualiza contacto
    navigate("/");
  };

  return (
    <>
      <h2>Editar perfil</h2>

      <input
        type="text"
        value={contact.name}
        onChange={(e) => setContact({ ...contact, name: e.target.value })}
      />

      <input
        type="text"
        value={contact.surname}
        onChange={(e) => setContact({ ...contact, surname: e.target.value })}
      />

      <input
        type="date"
        value={contact.birthdate}
        onChange={(e) => setContact({ ...contact, birthdate: e.target.value })}
      />
      <input
        type="text"
        value={contact.email}
        onChange={(e) =>
          setContact({ ...contact, email: e.target.value })
        }
      />

      <input
        type="text"
        value={contact.phonenumber}
        onChange={(e) =>
          setContact({ ...contact, phonenumber: e.target.value })
        }
      />

      <button onClick={saveChanges}>Guardar cambios</button>
    </>
  );
};
