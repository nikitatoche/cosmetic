import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Home from "./view/home.jsx"
import {
  BrowserRouter,
  Route,
  Routes
} from "react-router-dom"
import './index.css'
import App from './App.jsx'
// Fixed import: use the AllCosmetic component file
import AllCosmetic from './view/AllCosmetic.jsx'
import Contact from './view/Contact.jsx'
import BookinPage from './view/BookinPage.jsx'
import CosmeticDetails from './view/CosmeticDetails.jsx'
const rootElement = createRoot(document.getElementById('root'))

rootElement.render(
  <div>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
  <Route path="/explore" element={<AllCosmetic/>} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/book-now" element={<BookinPage />} /> 
  <Route path="/cosmetic-details" element={<CosmeticDetails />} /> 
      </Routes>
    </BrowserRouter>
  </div>
)