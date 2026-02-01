// import UserRegister from "./auth/UserRegister";
import { Routes,Route } from "react-router-dom";
import UserLogin from "./auth/UserLogin";
import HomePage from "./pages/HomePage";
import ProductPage from "./pages/ProductPage";
import Customers from "./pages/Customers";
import Orders from "./pages/Orders";

function App() {
  return (
    <>
      {/* <UserRegister /> */}
      <Routes>
        <Route path="/" element={<UserLogin/>}/>
        <Route path="/HomePage" element={<HomePage/>}/>
        <Route path="/ProductPage" element={<ProductPage/>}/>
        <Route path="/Customers" element={<Customers/>}/>
        <Route path="/Orders" element={<Orders/>}/>
        
      </Routes>
      
    </>
  );
}

export default App;
