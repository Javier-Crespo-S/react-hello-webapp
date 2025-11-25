import React from 'react'
import ReactDOM from 'react-dom/client'
import { RouterProvider } from "react-router-dom"
import { router } from "./routes"
import { ContactsProvider } from './context/ContactsContext'

const Main = () => {
    return (
        <React.StrictMode>
            <ContactsProvider>
                <RouterProvider router={router} />
            </ContactsProvider>
        </React.StrictMode>
    )
}

ReactDOM.createRoot(document.getElementById('root')).render(<Main />)


