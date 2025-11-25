import { useContacts } from "../context/ContactsContext";
import { Link } from "react-router-dom";

export const ContactList = () => {
  const { contacts, removeContact } = useContacts();

  return (
    <>
      <h3>Lista de contactos</h3>
      <ul style={{listStyleType: "none", padding: 0}}>
        {contacts.map((contact, index) => (
          <li key={index}>
            <strong>{contact.name} {contact.surname}</strong> {contact.birthdate} {contact.phonenumber} {contact.email}
            <Link to={`/edit/${index}`} style={{margin: "0.5rem 0.5rem"}}>
              <button>✏</button>
            </Link>
            <button  onClick={() => removeContact(index)}>❌</button>

            
          </li>
        ))}
      </ul>
    </>
  );
};

