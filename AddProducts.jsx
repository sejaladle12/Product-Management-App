// import axios from "axios";
// import { useState } from "react";

// const AddProducts = ({ products, setProducts }) => {
//     const API = "http://localhost:3000/Prdoucts";
//     const [formData, setFormData] = useState({
//         title: "",
//         price: "",
//         category: "",
//         stock: "",
//     });

//     const handlechange = (e) => {
//         setFormData({
//             ...formData,
//             [e.target.name]: e.target.value,
//         });
//     };

//     const addProduct = async () => {
//         try {
//             const response = await axios.post(API, formData);

//             setProducts([...products, response.data]);

//             setFormData({
//                 title: "",
//                 price: "",
//                 category: "",
//                 stock: "",
//             });
//         } catch (error) {
//             console.log(error);
//         }
//     };

//     return(
//         <>
//         <h4 className="text-success">Add Products</h4>
//         <div className="ab-4 p-4 border w-25 rounded bg-dark">
//             <input 
//              className="form-control mb-4" 
//              type="text"
//              name="title"
//              placeholder="Enter Title"
//              value={formData.title}
//              onChange={handlechange}
//              />
//             <input 
//              className="form-control mb-4" 
//              type="number"
//              name="price"
//              placeholder="Enter Price"
//              value={formData.price}
//              onChange={handlechange}
//             />
//             <input 
//              className="form-control mb-4" 
//              type="text"
//              name="category"
//              placeholder="Enter category"
//              value={formData.category}
//              onChange={handlechange}
//             />
//             <input 
//              className="form-control mb-4" 
//              type="text"
//              name="stock"
//              placeholder="Enter Stock"
//              value={formData.stock}
//              onChange={handlechange}
//             />
//             <button onClick={addProduct} className="btn btn-sm btn-success d-block mx-auto">Add Product</button>
//         </div>
//         </>
//     );
// }

// export default AddProducts;

import axios from "axios";
import { useState } from "react";

const AddProducts = ({ products, setProducts }) => {
  const API = "http://localhost:3000/Prdoucts";

  const [formData, setFormData] = useState({
    title: "",
    price: "",
    category: "",
    stock: "",
  });

  const handlechange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const addProduct = async () => {
    try {
      const response = await axios.post(API, formData);

      setProducts([...products, response.data]);

      setFormData({
        title: "",
        price: "",
        category: "",
        stock: "",
      });

      alert("Product Added Successfully ✅");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container py-5">

      <div className="row justify-content-center">

        <div className="col-md-6">

          <div className="card shadow-lg border-0">

            <div className="card-header bg-success text-white text-center">
              <h2>Add New Product</h2>
            </div>

            <div className="card-body p-4">

              <input
                className="form-control mb-3"
                type="text"
                name="title"
                placeholder="Enter Product Title"
                value={formData.title}
                onChange={handlechange}
              />

              <input
                className="form-control mb-3"
                type="number"
                name="price"
                placeholder="Enter Product Price"
                value={formData.price}
                onChange={handlechange}
              />

              <input
                className="form-control mb-3"
                type="text"
                name="category"
                placeholder="Enter Product Category"
                value={formData.category}
                onChange={handlechange}
              />

              <input
                className="form-control mb-4"
                type="number"
                name="stock"
                placeholder="Enter Product Stock"
                value={formData.stock}
                onChange={handlechange}
              />

              <button
                onClick={addProduct}
                className="btn btn-success w-100"
              >
                Add Product
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default AddProducts;