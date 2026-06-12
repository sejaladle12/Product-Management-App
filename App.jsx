// /* Axios is a javascript library used to make HTTP request from fronted to backend and automatically handles JSON data conversion. */

// import { useEffect, useState } from 'react';
// import './App.css'
// import axios from 'axios';
// import AddProducts from './components/AddProducts';
// import DeleteProducts from './components/DeleteProducts';
// import UpdateProducts from './components/UpdateProducts';
// import Navbar from './components/Navbar';
// import { BrowserRouter, Routes, Route } from "react-router-dom";

// function App() {
//   const API = "http://localhost:3000/Prdoucts";
//   const [products, setProducts] = useState([]);
//   const [selectedId, setSelectedId] = useState(null);

//   const getProductsData = async () => {
//     try {
//       const response = await axios.get(API);
//       console.log(response.data);
//       setProducts(response.data);
//     } catch (error) {
//       console.log("API Failed !!");
//       console.log(error);
//     }
//   };

//   useEffect(() => {
//     getProductsData();
//   }, [products]);

//   return (
//     <>
//       <BrowserRouter>

//       <Navbar />

//       <Routes>

//         <Route
//           path="/"
//           element={
//             <div className='container py-4'>

//               <h1 className='text-center'>
//                 Products List
//               </h1>

//               <div className='row'>

//                 {products.map((item) => (

//                   <div
//                     key={item.id}
//                     className='col-md-4 mb-4'
//                   >

//                     <div className='card shadow-sm h-100'>

//                       <h5 className='card-title'>
//                         Title: {item.title}
//                       </h5>

//                       <div className='card-body'>

//                         <DeleteProducts
//                           id={item.id}
//                           products={products}
//                           setProducts={setProducts}
//                         />

//                         <p>
//                           <b>ID:</b> {item.id}
//                         </p>

//                         <p>
//                           <b>Price:</b> {item.price}
//                         </p>

//                         <p>
//                           <b>Category:</b> {item.category}
//                         </p>

//                         <p>
//                           <b>Stock:</b> {item.stock}
//                         </p>

//                         <button className='btn btn-warning mb-4' onClick={() => setSelectedId(item.id)}> Edit Product </button>

//                       </div>

//                     </div>

//                   </div>
//                 ))}

//               </div>

//             </div>
//           }
//         />

//         <Route
//           path="/addproduct"
//           element={
//             <AddProducts
//               products={products}
//               setProducts={setProducts}
//             />
//           }
//         />

//         <Route
//           path="/updateproduct"
//           element={
//             <UpdateProducts
//               id={selectedId}
//               products={products}
//               setProducts={setProducts}
//               setSelectedId={setSelectedId}
//             />
//           }
//         />

//       </Routes>

//     </BrowserRouter>

//       {/* <div className='container py-4'>
//         <h1 className='text-center'>Products List</h1>
//         <AddProducts/>
//         <br/>
//         <div className='row'>
//           {products.map((item) => (
//             <div key={item.id} className='col-md-4 mb-4'>
//               <div className='card shadow-sm h-100'>
//                 <h5 className='card-title'>Title: {item.title}</h5>
//                 <div className='card-body'>
//                   <DeleteProducts 
//                    id={item.id}
//                    products={products}
//                    setProducts={setProducts}
//                   />
                  
//                   <p className='card-text'>
//                     <b>ID: {item.id}</b>
//                   </p>
//                   <p className='card-text'>
//                     <b>Price: {item.price}</b>
//                   </p>
//                   <p className='card-text'>
//                     <b>Category: {item.category}</b>
//                   </p>
//                   <p className='card-text'>
//                     <b>Stock: {item.stock}</b>
//                   </p>

//                   <button className='btn btn-warning mb-4' onClick={() => setSelectedId(item.id)}>Edit Product</button>
//                   <button className='btn btn-primary w-100'>Buy Now</button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {selectedId && (
//           <UpdateProducts
//           id={selectedId}
//           products={products}
//           setProducts={setProducts}
//           setSelectedId={setSelectedId}
//           />
//         )}
//       </div> */}
//     </>
//   )
// }

// export default App

import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";
import AddProducts from "./components/AddProducts";
import DeleteProducts from "./components/DeleteProducts";
import UpdateProducts from "./components/UpdateProducts";
import Navbar from "./components/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  const API = "http://localhost:3000/Prdoucts";

  const [products, setProducts] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [search, setSearch] = useState("");

  const getProductsData = async () => {
    try {
      const response = await axios.get(API);
      setProducts(response.data);
    } catch (error) {
      console.log("API Failed !!");
      console.log(error);
    }
  };

  useEffect(() => {
    getProductsData();
  }, []);

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <div className="container py-4">

              {/* Hero Section */}
              <div className="bg-dark text-white text-center p-5 rounded mb-5 shadow">
                <h1 className="display-4 fw-bold">
                  Product Management System
                </h1>

                <p className="lead">
                  Manage Products, Categories & Inventory Easily
                </p>
              </div>

              {/* Dashboard Cards */}
              <div className="row mb-5">

                <div className="col-md-4 mb-3">
                  <div className="card shadow text-center">
                    <div className="card-body">
                      <h2>{products.length}</h2>
                      <p>Total Products</p>
                    </div>
                  </div>
                </div>

                <div className="col-md-4 mb-3">
                  <div className="card shadow text-center">
                    <div className="card-body">
                      <h2>
                        ₹
                        {products.reduce(
                          (acc, item) => acc + Number(item.price),
                          0
                        )}
                      </h2>
                      <p>Total Inventory Value</p>
                    </div>
                  </div>
                </div>

                <div className="col-md-4 mb-3">
                  <div className="card shadow text-center">
                    <div className="card-body">
                      <h2>
                        {
                          products.filter(
                            (item) => Number(item.stock) < 20
                          ).length
                        }
                      </h2>
                      <p>Low Stock Products</p>
                    </div>
                  </div>
                </div>

              </div>

              {/* Search */}
              <input
                type="text"
                className="form-control mb-4"
                placeholder="Search Product..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <h1 className="text-center mb-4">
                Products List
              </h1>

              <div className="row">

                {products
                  .filter((item) =>
                    item.title
                      .toLowerCase()
                      .includes(search.toLowerCase())
                  )
                  .map((item) => (

                    <div
                      key={item.id}
                      className="col-md-4 mb-4"
                    >

                      <div className="card shadow h-100">

                        <div className="card-body">

                          <h4 className="card-title mb-3">
                            {item.title}
                          </h4>

                          <span className="badge bg-success mb-3">
                            {item.category}
                          </span>

                          <DeleteProducts
                            id={item.id}
                            products={products}
                            setProducts={setProducts}
                          />

                          <p>
                            <b>ID:</b> {item.id}
                          </p>

                          <p>
                            <b>Price:</b> ₹{item.price}
                          </p>

                          <p>
                            <b>Stock:</b> {item.stock}
                          </p>

                          {Number(item.stock) < 20 ? (
                            <span className="badge bg-danger mb-3">
                              Low Stock
                            </span>
                          ) : (
                            <span className="badge bg-success mb-3">
                              In Stock
                            </span>
                          )}

                          <br />

                          <button
                            className="btn btn-warning me-2 mt-3"
                            onClick={() =>
                              setSelectedId(item.id)
                            }
                          >
                            Edit Product
                          </button>

                          <button className="btn btn-primary mt-3">
                            Buy Now
                          </button>

                        </div>

                      </div>

                    </div>
                  ))}

              </div>
            </div>
          }
        />

        <Route
          path="/addproduct"
          element={
            <AddProducts
              products={products}
              setProducts={setProducts}
            />
          }
        />

        <Route
          path="/updateproduct"
          element={
            <UpdateProducts
              id={selectedId}
              products={products}
              setProducts={setProducts}
              setSelectedId={setSelectedId}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;