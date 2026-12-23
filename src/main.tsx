import {createRoot} from 'react-dom/client';
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import Layout from './Layout';import Home from './Home';import Contact from './Contact';import './index.css';
createRoot(document.getElementById('root')!).render(<BrowserRouter><Layout><Routes>
<Route path="/contact" element={<Contact/>}/><Route path="*" element={<Home/>}/></Routes></Layout></BrowserRouter>);
