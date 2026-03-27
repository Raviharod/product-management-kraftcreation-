import { Link } from "react-router-dom";
import {useNavigate } from "react-router-dom";

function Navbar(){
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return <>
    <nav className="bg-gray-900 text-white px-9 py-5 flex justify-between items-center">
      <h1 className="text-xl font-bold">Product Manager</h1>
      
      <div className="flex gap-4 justify-center items-center">
        <Link to="/" className="hover:text-gray-300">Home</Link>
        <Link to="/add" className="hover:text-gray-300">Add Product</Link>
        <Link to="/login" className="hover:text-gray-300">Login</Link>
        {token ? (
          <button
            onClick={handleLogout}
            className="bg-red-500 px-3 py-1 rounded"
          >
            Logout
          </button>
        ) : (
          <Link to="/login" className="bg-blue-500 px-3 py-1 rounded">Login</Link>
        )}
      </div>
    </nav>
  </>
}

export default Navbar;