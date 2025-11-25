import { createContext, useContext, useReducer } from "react";


const initialStore = {
  contacts: []
};

// ---- 2. REDUCER (GESTIONA ACCIONES) ----
const contactsReducer = (state, action) => {
  switch (action.type) {
    case "ADD_CONTACT":
      return {
        ...state,
        contacts: [...state.contacts, action.value]
      };
    case "UPDATE_CONTACT":
      const updatedContacts = [...state.contacts];
      updatedContacts[action.index] = action.value;
      return { ...state, contacts: updatedContacts };

    case "REMOVE_CONTACT":
      return {
        ...state,
        contacts: state.contacts.filter((_, index) => index !== action.value)
      };

    default:
      return state;
  }
};

// ---- 3. CREACIÓN DEL CONTEXTO ----
const ContactsContext = createContext();

// ---- 4. PROVIDER (ENVUELVE LA APP) ----
export const ContactsProvider = ({ children }) => {
  const [store, dispatch] = useReducer(contactsReducer, initialStore);

  const addContact = (contact) => {
    dispatch({ type: "ADD_CONTACT", value: contact });
  };

  const updateContact = (index, updatedContact) => {
    dispatch({ type: "UPDATE_CONTACT", index, value: updatedContact });
  };

  const removeContact = (index) => {
    dispatch({ type: "REMOVE_CONTACT", value: index });
  };

  return (
    <ContactsContext.Provider value={{ contacts: store.contacts, addContact, removeContact, updateContact }}>
      {children}
    </ContactsContext.Provider>
  );
};

// ---- 5. CUSTOM HOOK ----
export const useContacts = () => useContext(ContactsContext);
