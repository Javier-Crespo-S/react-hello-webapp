import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useContacts } from "../context/ContactsContext";


export const Create_Profile = () => {
    const [contact, setContact] = useState({
        name: '',
        surname: '',
        birthdate: '',
        email:'',
        phonenumber: ''
    });

    const { addContact } = useContacts();

    const navigate = useNavigate();

    const saveContact = () => {
        addContact(contact);
        navigate("/");
    }
    

    return (
        <>
        <h2>Crear perfil</h2>
        
         <input
        type="text"
        placeholder="Nombre"
        value={contact.name}
        onChange={(e) => setContact({ ...contact, name: e.target.value })}
        />

        <input
            type="text"
            placeholder="Apellido"
            value={contact.surname}
            onChange={(e) => setContact({ ...contact, surname: e.target.value })}
        />

        <input
            type="date"
            value={contact.birthdate}
            onChange={(e) => setContact({ ...contact, birthdate: e.target.value })}
        />
        <input
            type="email"
            placeholder="Email"
            value={contact.email}
            onChange={(e) => setContact({ ...contact, email: e.target.value })}
        />

        <input
            type="tel"
            placeholder="Teléfono"
            value={contact.phonenumber}
            onChange={(e) =>
            setContact({ ...contact, phonenumber: e.target.value })
            }
        />
        <button onClick={saveContact}>Guardar perfil</button>  
            
        </>
    )
};