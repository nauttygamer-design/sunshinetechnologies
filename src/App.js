
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';

import { BrowserRouter ,Routes, Route, Link } from 'react-router-dom';
import Signup from './components/Signup';
import Signin from './components/Signin';
import Addproduct from './components/Addproduct';
import Getproducts from './components/Getproducts';
import Mpesapayments from './components/Mpesapayments';
import Navbar from './components/Navbar';
function App() {
  return (
    <BrowserRouter>
    
    <div className="App">
      {/* navbar goes here  */}
      <Navbar />
      <header className="App-header bg-dark">
        
        <h1 className='text-primary spicy-rice-regular'>Welcome to Sunshine Technologies</h1>
       
      </header>
      <nav>
        <Link to="/signup" className='btn btn-dark m-1'>Signup</Link>
        <Link to="/signin" className='btn btn-dark m-1'>Signin</Link>
        <Link to="/addproducts" className='btn btn-dark m-1'>Addproduct</Link>
        <Link to="/getproduct" className='btn btn-dark m-1'>Getproduct</Link>
      </nav>
      <Routes>
        <Route path='/getproduct' element={<Getproducts />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/signin' element={<Signin />} />
        <Route path='/addproducts' element={<Addproduct />} />
        <Route path='/makepayment' element={<Mpesapayments />} />
      </Routes>
    </div>
    </BrowserRouter>
  );
}

export default App;
