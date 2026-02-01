import { Navbar, Nav, NavDropdown, Form } from "react-bootstrap";
import { Button, Container, Table } from "react-bootstrap";
{
  /* <FontAwesomeIcon icon={byPrefixAndName.fas['circle-plus']} /> */
}
import { FaPlusCircle } from "react-icons/fa";
import { useState } from "react";
import { useEffect } from "react";
import ProductModal from "../components/productModal";
import CategoryModal from "../components/CategoryModal";
import EditProduct from "../components/EditProduct";
import ViewCategoryModal from "../components/ViewCategoryModal";

function ProductPage() {
  const [showModal, setShowModal] = useState(false);
  const [showCatModal, setShowCatModal] = useState(false);
  const [showViewCatModal, setShowViewCatModal] = useState(false);
  const [showPEditModal, setShowPEditModal] = useState(false);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);


  


useEffect(() => {
  fetch("http://localhost:8000/api/categories")
    .then(res => res.json())
    .then(data => setCategories(data));
}, []);


useEffect(() => {
  fetchProducts();
}, []);

const fetchProducts = async () => {
  const res = await fetch("http://localhost:8000/api/products");
  const data = await res.json();
  setProducts(data);
};

const deleteProduct = async (productId) => {
  if (!window.confirm("Are you sure you want to delete this product?")) return;

  try {
    const res = await fetch(`http://localhost:8000/api/products/${productId}`, {
      method: "DELETE",
    });

    const data = await res.json();
    console.log(data);

    if (res.ok) {
      alert("Product deleted!");
      fetchProducts(); // reload table
    } else {
      alert(data.message || "Delete failed");
    }

  } catch (err) {
    console.log("Error:", err);
    alert("Server error");
  }
};

  return (
    <>
      <Navbar expand="lg" className="bg-body-tertiary">
        <Container>
          <Nav className="me-auto align-items-center">
            <Button
              onClick={() => setShowModal(true)}
              variant="primary"
              className="me-3"
            >
              
              Add New Product <FaPlusCircle className="mx-2" />
            </Button>
            <Button
              onClick={() => setShowCatModal(true)}
              variant="primary"
              className="me-3"
            >
              
              Add New Category <FaPlusCircle className="mx-2" />
            </Button>

            <NavDropdown title="Category">
              {categories.map(cat => (
                <NavDropdown.Item  key={cat.categoryId}>
                  {cat.categoryName}
                </NavDropdown.Item >
              ))}
            </NavDropdown>
          </Nav>

           <Button
              onClick={() => setShowViewCatModal(true)}
              variant="primary"
              className="me-3"
            >
          
              View Categories 
            </Button>
          <Form className="d-flex" role="search">
            <Form.Control
              type="Search"
              placeholder="search"
              className="mx-3"
            ></Form.Control>
            <Button variant="dark">Search</Button>
          </Form>
        </Container>
      </Navbar>

      <div className="d-flex justify-content-center mt-5 mx-5 w-70 ">
        <Table>
          <thead>
            <tr>
              <th>Product Id</th>
              <th>Product Name</th>
              <th>Product Category</th>
              <th>Price</th>
              <th>Stock Quantity</th>
              <th colSpan={2}></th>
             
            </tr>
          </thead>
          <tbody>
            {products.map(product =>(
              <tr key={product.productId}>
                <td>{product.productId} </td>
                <td>{product.productName} </td>
                <td>{product.category ? product.category.categoryName:""} </td>
                <td>{product.price} </td>
                <td>{product.stockQuantity} </td>
           
             <td>
                <Button
                  variant="outline-success"
                  onClick={() =>{ setSelectedProduct(product); setShowPEditModal(true); }}
                  className="me-3"
                >
                  Edit
                </Button>
              </td>
              <td>
                <Button onClick={() => deleteProduct(product.productId)} variant="outline-danger">Delete</Button>
              </td>
            </tr>

             ))}

          
          </tbody>
        </Table>
      </div>

      <ProductModal show={showModal} closeModal={() => setShowModal(false)}
       onProductAdded={(newProduct) => setProducts(prev => [...prev, newProduct])} />
      <CategoryModal
        show={showCatModal}
        closeCatModal={() => setShowCatModal(false)}
        onCategoryAdded={(newCat) => setCategories(prev => [...prev, newCat])}
        
      />
      <EditProduct show={showPEditModal} closePEditModal={() => setShowPEditModal(false)}
        product={selectedProduct}
        categories={categories}
        onProductUpdated={fetchProducts} />

        <ViewCategoryModal show={showViewCatModal} closeViewModal={() => setShowViewCatModal(false)}
      />

    </>

        
  );
}

export default ProductPage;
