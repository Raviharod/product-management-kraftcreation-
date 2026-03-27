import './App.css'
import { Route, Routes } from 'react-router-dom'

import Navbar from './components/Navbar';
import AddProduct from './pages/AddProduct';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import ProductDetail from './pages/ProductDetails';
import EditProduct from './pages/EditProduct';

function App() {
  return (
    <>
      <Navbar></Navbar>

      <Routes>
        <Route path='/' element={<Dashboard></Dashboard>}/>
        <Route path='/add' element={<AddProduct></AddProduct>}/>
        <Route path='/login' element={<Login></Login>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/product/:id' element={<ProductDetail/>}/>
        <Route path='/edit/:id' element={<EditProduct/>}/>
      </Routes>
    </>
  )
}

export default App
