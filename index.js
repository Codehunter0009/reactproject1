import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import Contact from './Contact';
import Faqs from './Faqs';
import Blogs from './Blogs';
import NotFound from './NotFound';
import RealtedProducts from './RealtedProducts';
import SingleProducts from './SingleProducts';
import Location from './Location';
import Cart from './Cart';
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" Component={App}/>
        <Route path="/faqs" Component={Faqs}/>
        <Route path="/contact" Component={Contact}/>
        <Route path="/blogs" Component={Blogs}/>
        <Route path="/search" Component={RealtedProducts}/>
        <Route path="/s/:id" Component={SingleProducts}/>
        <Route path="/cart" Component={Cart}/>
        <Route path="/location" Component={Location}/>
        <Route path="*" Component={NotFound}/>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);


reportWebVitals();
