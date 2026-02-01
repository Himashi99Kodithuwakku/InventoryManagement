import {
  Modal,
  Form,
  InputGroup,
  FormControl,
  Button,
} from "react-bootstrap";

import { useState, useEffect } from "react";


function EditProduct({ show, closePEditModal,product, categories, onProductUpdated }) {

  const [productName, setProductName] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [price, setPrice] = useState("");
  const [stockQuantity, setStockQuantity] = useState("");

    useEffect(() => {
    if (product) {
      setProductName(product.productName);
      setCategoryId(product.categoryId);
      setPrice(product.price);
      setStockQuantity(product.stockQuantity);
    }
  }, [product]);

  const editProduct = async () => {
    const updatedProduct = {
      productName,
      categoryId,
      price,
      stockQuantity,
    };

    console.log("Updating product:", updatedProduct);

    try {
      const res = await fetch(`http://localhost:8000/api/products/${product.productId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedProduct),
      });

      const data = await res.json();
      console.log("Server response:", data);

      if (res.ok) {
        alert("Product updated!");
        onProductUpdated();
        closePEditModal();
      } else {
        alert(data.message || "Update failed");
      }

    } catch (err) {
      console.log("Error:", err);
      alert("Server error");
    }
  };

  return (
    <>

      <Modal show={show} onHide={closePEditModal}>
        <Modal.Header closeButton>
          <Modal.Title  >Edit Product</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form>
            <InputGroup className="mb-3">
              <InputGroup.Text style={{ width:'35%'}}>Product Name</InputGroup.Text>
              <FormControl placeholder="Enter Product Name"
              value={productName} 
              onChange={(e) => setProductName(e.target.value)}/> 

            </InputGroup>

            <InputGroup className="mb-3">
              <InputGroup.Text style={{ width:'35%'}}>Select Category</InputGroup.Text>
            <Form.Select value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
                <option value="">Select Category</option>
                {categories.map(cat => (
                  <option key={cat.categoryId} value={cat.categoryId}>
                    {cat.categoryName}
                  </option>
                ))}
            </Form.Select>
            </InputGroup>

            <InputGroup className="mb-3">
              <InputGroup.Text style={{ width:'35%'}}>Price Rs:</InputGroup.Text>
              <FormControl placeholder="Enter Price"
              value={price} onChange={(e) => setPrice(e.target.value)}/> 
            </InputGroup>

            <InputGroup className="mb-3">
              <InputGroup.Text style={{ width:'35%'}}>Stock Quantity</InputGroup.Text>
              <FormControl placeholder="Enter Stock Quantity"
              value={stockQuantity} onChange={(e) => setStockQuantity(e.target.value)} /> 
            </InputGroup>
          </Form>
        <div className="d-flex justify-content-end mt-3">
            <Button onClick={editProduct} variant="success" className="me-2 "> Update </Button>
            <Button onClick={closePEditModal}  variant="dark" className="me-2 "> Cancel </Button>

        </div>
           
                 
        </Modal.Body>
      </Modal>

      {/* </div> */}
    </>
  );
}

export default EditProduct;
