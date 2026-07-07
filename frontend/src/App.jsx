import './App.css'
import {BrowserRouter,Route,Routes} from "react-router-dom";
import User from "./pages/User";
import Product from "./pages/Product";
import Order from "./pages/Order";

function App() {
  return (
    <>
      <BrowserRouter>
      <Routes>
      <Route path="/" element={<User/>}/>
      <Route path="/product" element={<Product/>}/>
      <Route path="/order" element={<Order/>}/>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
