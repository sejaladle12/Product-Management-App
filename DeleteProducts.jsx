// import axios from "axios";

// const DeleteProducts = ({ id, products, setProducts }) => {
//     const API = "http://localhost:3000/Prdoucts";
//     const deleteProduct = async () => {
//         try {
//             await axios.delete(`${API}/${id}`);

//             const updatedProduct = products.filter((item) => item.id !== id);
//             setProducts(updatedProduct);
//         } catch (error) {
//             console.log(error);
//             console.log("Product deleted failed!!");
//         }
//     };

//     return (
//         <>
//         <button className="btn  btn-danger w-50 mb-3" onClick={deleteProduct}>
//             Delete Products
//         </button>
//         </>
//     );
// }

// export default DeleteProducts;

import axios from "axios";

const DeleteProducts = ({ id, products, setProducts }) => {
  const API = "http://localhost:3000/Prdoucts";

  const deleteProduct = async () => {
    try {
      await axios.delete(`${API}/${id}`);

      const updatedProduct = products.filter(
        (item) => item.id !== id
      );

      setProducts(updatedProduct);
    } catch (error) {
      console.log(error);
      console.log("Product deleted failed!!");
    }
  };

  return (
    <button
      className="btn btn-danger w-100 mb-3 fw-semibold"
      onClick={deleteProduct}
    >
      🗑 Delete Product
    </button>
  );
};

export default DeleteProducts;