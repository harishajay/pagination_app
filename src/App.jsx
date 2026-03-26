import { useState, useEffect } from 'react';

function App() {
  const [file, setfiles] = useState(null);
  const [imageUrl, setImageUrl] = useState(""); // ✅ store uploaded image URL

  const handleChange = (e) => {
    setfiles(e.target.files[0]);
  };

  const handleUpload = async () => {
    const formdata = new FormData();
    formdata.append("profile", file);

    try {
      const response = await fetch("http://localhost:4000/upload", {
        method: "POST",
        body: formdata,
      });

      const data = await response.json();
      console.log(data);

      // ✅ Build full image URL from backend response
      const fullUrl = `http://localhost:4000/${data.user.images}`;
      setImageUrl(fullUrl);
      console.log(fullUrl)
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <input type="file" onChange={handleChange} />
      <button onClick={handleUpload}> Upload </button>

      {/* ✅ Show uploaded image */}
      {imageUrl && (
        <div>
          <h3>Uploaded Image:</h3>
          <img src={imageUrl} alt="uploaded" width="200" />
        </div>
      )}
    </div>
  );
}


// function App() {
//   const [users, setUsers] = useState([]);
//   const [page, setPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);

//   // Fetch users from backend
//   const fetchUsers = async (pageNumber) => {
//     const res = await fetch(`http://localhost:4000/users?page=${pageNumber}`);
//     console.log(res)
//     const data = await res.json();
//     // console.log(data);

//     setUsers(data.users);
//     console.log(data.users)
//     setTotalPages(data.totalPages);
//   };

//   // Call API whenever page changes
//   useEffect(() => {
//     fetchUsers(page);
//   }, [page]);

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>User Table</h2>

//       {/* Table */}
//       <table border="1" cellPadding="10">
//         <thead>
//           <tr>
//             <th>Name</th>
//             <th>Age</th>
//             <th>Gender</th>
//           </tr>
//         </thead>

//         <tbody>
//           {users.map((user, index) => (
//             <tr key={index}>
//               <td>{user.name}</td>
//               <td>{user.age}</td>
//               <td>{user.gender}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       {/* Pagination Buttons */}
//       <div style={{ marginTop: "20px" }}>
//         {[...Array(totalPages)].map((_, i) => (
//           <button
//             key={i}
//             onClick={() => setPage(i + 1)}
//             style={{ margin: "5px" }}
//           >
//             {i + 1}
//           </button>
//         ))}
//       </div>
//     </div>
//   );
// }


// function App() {

//   const [filters, setFilters] = useState({
//     category: "",
//     brand: "",
//     color: "",
//     rating: "",
//     minPrice: "",
//     maxPrice: "",
//     sort: "",
//   });
   
//   const [products, setProducts] = useState([]);

//   // ✅ Handle input
//   const handleChange = (e) => {
//     setFilters({
//       ...filters,
//       [e.target.name]: e.target.value,
//     });
//   };
//          console.log(filters)
//   // ✅ Fetch products
//   const fetchProducts = async () => {
//     try {
//       const query = new URLSearchParams(
//         Object.fromEntries(
//           Object.entries(filters).filter(([_, v]) => v !== "")
//         )
//       ).toString();
//       console.log(query);

//       const res = await fetch(`http://localhost:4000/products?${query}`);
//       const data = await res.json();
//       console.log(data)
//       setProducts(data);
      
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // ✅ Auto call API
//   useEffect(() => {
//     fetchProducts();
//   }, [filters]);

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Product Filter</h2>

//       {/* CATEGORY */}
//       <select name="category" onChange={handleChange}>
//         <option value="">All Category</option>
//         <option value="shirt">Shirt</option>
//       </select>

//       {/* BRAND */}
//       <select name="brand" onChange={handleChange}>
//         <option value="">All Brand</option>
//         <option value="nike">Nike</option>
//         <option value="adidas">Adidas</option>
//         <option value="puma">Puma</option>
//       </select>

//       {/* PRICE */}
//       <input
//         type="number"
//         name="minPrice"
//         placeholder="Min Price"
//         onChange={handleChange}
//       />

//       <input
//         type="number"
//         name="maxPrice"
//         placeholder="Max Price"
//         onChange={handleChange}
//       />

//       {/* RATING */}
//       <select name="rating" onChange={handleChange}>
//         <option value="">All Ratings</option>
//         <option value="1">1+</option>
//         <option value="2">2+</option>
//         <option value="3">3+</option>
//         <option value="4">4+</option>
//       </select>

//       {/* SORT */}
//       <select name="sort" onChange={handleChange}>
//         <option value="">Sort</option>
//         <option value="price_asc">Price Low → High</option>
//         <option value="price_desc">Price High → Low</option>
//         <option value="rating_desc">Rating High → Low</option>
//       </select>

//       <hr />

//       {/* PRODUCTS */}
//       <div>
//         {products.map((item) => (
//           <div key={item._id} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
//             <h3>{item.name}</h3>
//             <p>Brand: {item.brand}</p>
//             <p>Category: {item.category}</p>
//             <p>Price: ₹{item.price}</p>
//             <p>Rating: ⭐ {item.rating}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }


export default App;
// export default Upload;
