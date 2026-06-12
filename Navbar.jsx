// import { Link } from "react-router-dom";

// const Navbar = () => {

//     return (

//         <nav className="navbar navbar-dark bg-dark px-4">

//             <h2 className="text-white"> Product App </h2>

//             <div>

//                 <Link to="/" className="btn btn-primary me-3">Home</Link>

//                 <Link to="/addproduct" className="btn btn-success me-3">Add Product</Link>

//                 <Link to="/updateproduct" className="btn btn-warning" >Update Product </Link>

//             </div>

//         </nav>
//     );
// };

// export default Navbar;

import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm py-3">

      <div className="container">

        <h2 className="text-white fw-bold m-0">
          🛒 ProductHub
        </h2>

        <div>

          <Link
            to="/"
            className="btn btn-outline-light me-2"
          >
            Home
          </Link>

          <Link
            to="/addproduct"
            className="btn btn-success me-2"
          >
            Add Product
          </Link>

          <Link
            to="/updateproduct"
            className="btn btn-warning"
          >
            Update Product
          </Link>

        </div>

      </div>

    </nav>
  );
};

export default Navbar;