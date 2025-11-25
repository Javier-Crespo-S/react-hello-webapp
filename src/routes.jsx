import {
  createBrowserRouter,
  createRoutesFromElements,
  Route
} from "react-router-dom";

import {Layout} from "./components/Layout";
import {ContactList} from "./pages/contactlist";
import {Create_Profile} from "./pages/create";
import {Edit_Profile} from "./pages/edit";

export const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />}>
      <Route index element={<ContactList />} />
      <Route path="create" element={<Create_Profile />} />
      <Route path="edit/:id" element={<Edit_Profile />} />
    </Route>
  )
);
