// import axios from "axios";
// import { useEffect, useState } from "react";

// const UpdateProducts = ({ id, products, setProducts, setSelectedId }) => {
//     const API = "http://localhost:3000/Prdoucts";

//     const [formData, setFormData] = useState({
//       title: "",
//       price: "",
//       category: "",
//       stock: "",
//     });

//     useEffect(() => {
//         const productData = products.find((item) => item.id === id);
//         if (productData) {
//             setFormData(productData);
//         }
//     }, [id, products]);

//     const handlechange = (e) => {
//         setFormData({
//             ...formData,
//             [e.target.name]: e.target.value,
//         });
//     };

//     const handleSubmit = async () => {
//         try {
//             const response = await axios.put(`${API}/${id}`, formData);
//             const newupdatedProduct = products.map((item) =>
//             item.id === id ? response.data : item,
//         );

//         setProducts(newupdatedProduct);
//         setSelectedId(null);
//         console.log("product successfully Updated!!");
//         } catch (error) {
//             console.log("product update has been failed!!");
//             console.log(error);
//         }
//     };

//     return (
//         <>
//         <h1>Update Products</h1>
//         <div className="bg-dark w-25 mb-4 p-4 border rounded">
//             <form onSubmit={handleSubmit}>
//                 <input 
//                 className="form-control mb-4"
//                 name="title"
//                 type="text"
//                 placeholder="title"
//                 value={formData.title}
//                 onChange={handlechange}
//                 />
//                 <input 
//                 className="form-control mb-4"
//                 name="price"
//                 type="number"
//                 placeholder="price"
//                 value={formData.price}
//                 onChange={handlechange}
//                 />
//                  <input 
//                 className="form-control mb-4"
//                 name="category"
//                 type="text"
//                 placeholder="category"
//                 value={formData.category}
//                 onChange={handlechange}
//                 />
//                  <input 
//                 className="form-control mb-4"
//                 name="stock"
//                 type="text"
//                 placeholder="stock"
//                 value={formData.stock}
//                 onChange={handlechange}
//                 />
//                 <button type="submit" className="btn btn-success d-block mx-auto">Update Product</button>
//             </form>
//         </div>
//         </>
//     );
// }

// export default  UpdateProducts; 


// import { useEffect, useState } from "react";
// import axios from "axios";

// const UpdateProduct = ({ id, products, setProducts, setSelectedId }) => {
//   const API = "http://localhost:3000/products";

//   const [formData, setFormData] = useState({
//     title: "",
//     price: "",
//     category: "",
//     stock: "",
//   });

//   useEffect(() => {
//     const productData = products.find((item) => item.id === id);
//     if (productData) {
//       setFormData(productData);
//     }
//   }, [id, products]);

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async () => {
//     try {
//       const response = await axios.put(`${API}/${id}`, formData);
//       const newupdatedProduct = products.map((item) =>
//         item.id === id ? response.data : item,
//       );

//       setProducts(newupdatedProduct);
//       setSelectedId(null);
//       console.log("Product successfully Updated!!!");
//     } catch (err) {
//       console.log("Product update has been failed!!");

//       console.log(err);
//     }
//   };

//   return (
//     <>
//       <h1>Update Product</h1>
//       <div className="bg-dark w-25 mb-4  p-4 border rounded">
//         <form onSubmit={handleSubmit}>
//           <input
//             className="form-control mb-4"
//             name="price"
//             type="text"
//             placeholder="title"
//             value={formData.title}
//             onChange={handleChange}
//           />
//           <input
//             className="form-control mb-4"
//             name="price"
//             type="number"
//             placeholder="price"
//             value={formData.price}
//             onChange={handleChange}
//           />
//           <input
//             className="form-control mb-4"
//             name="category"
//             type="text"
//             placeholder="category"
//             value={formData.category}
//             onChange={handleChange}
//           />
//           <input
//             className="form-control mb-4"
//             name="stock"
//             type="number"
//             placeholder="stock"
//             value={formData.stock}
//             onChange={handleChange}
//           />
//           <button type="submit" className="btn btn-success d-block mx-auto">
//             Update Product
//           </button>
//         </form>
//       </div>
//     </>
//   );
// };
// export default UpdateProduct;


import { useEffect, useState } from "react";
import axios from "axios";

const UpdateProducts = ({
  id,
  products,
  setProducts,
  setSelectedId,
}) => {

  const API = "http://localhost:3000/Prdoucts";

  const [formData, setFormData] = useState({
    title: "",
    price: "",
    category: "",
    stock: "",
  });

  useEffect(() => {

    const productData = products.find(
      (item) => item.id === id
    );

    if (productData) {
      setFormData(productData);
    }

  }, [id, products]);

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await axios.put(
        `${API}/${id}`,
        formData
      );

      const updatedProducts = products.map((item) =>
        item.id === id
          ? response.data
          : item
      );

      setProducts(updatedProducts);
      setSelectedId(null);

      alert("Product Updated Successfully ✅");

    } catch (error) {

      console.log(error);
      alert("Product Update Failed ❌");

    }
  };

  return (
    <div className="container py-5">

      <div className="row justify-content-center">

        <div className="col-md-6">

          <div className="card shadow-lg border-0">

            <div className="card-header bg-warning text-dark text-center">
              <h2>Update Product</h2>
            </div>

            <div className="card-body p-4">

              {!id ? (

                <div className="text-center">
                  <h5>
                    Please select a product to edit
                  </h5>
                </div>

              ) : (

                <form onSubmit={handleSubmit}>

                  <input
                    className="form-control mb-3"
                    name="title"
                    type="text"
                    placeholder="Product Title"
                    value={formData.title}
                    onChange={handleChange}
                  />

                  <input
                    className="form-control mb-3"
                    name="price"
                    type="number"
                    placeholder="Product Price"
                    value={formData.price}
                    onChange={handleChange}
                  />

                  <input
                    className="form-control mb-3"
                    name="category"
                    type="text"
                    placeholder="Product Category"
                    value={formData.category}
                    onChange={handleChange}
                  />

                  <input
                    className="form-control mb-4"
                    name="stock"
                    type="number"
                    placeholder="Product Stock"
                    value={formData.stock}
                    onChange={handleChange}
                  />

                  <button
                    type="submit"
                    className="btn btn-warning w-100 fw-bold"
                  >
                    Update Product
                  </button>

                </form>

              )}

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default UpdateProducts;