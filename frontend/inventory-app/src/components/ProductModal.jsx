import {
  Modal,
  Form,
  InputGroup,
  FormControl,
  Button,
} from "react-bootstrap";



import { useEffect, useState } from "react";

function ProductModal({ show, closeModal,onProductAdded }) {

  const [categories, setCategories] = useState([]);
  const [productName, setProductName] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [price, setPrice] = useState("");
  const [stockQuantity, setStockQuantity] = useState("");

  useEffect(() => {
    fetchCategories();
  }, []);


    const fetchCategories = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/categories");
      const data = await res.json();
      console.log("Fetched categories:", data); 
      setCategories(data);
    } catch (error) {
      console.log("Error fetching categories:", error);
    }
  };

  const handleSave = async () => {
    if (!productName || !categoryId || !price || !stockQuantity)
       return alert("Fill all fields");

    const newProduct = {
      productName: productName,
      categoryId: categoryId,
      price: parseFloat(price),
      stockQuantity: parseInt(stockQuantity),
    };
      console.log("Saving new product:", newProduct);

    try {
      const response = await fetch("http://localhost:8000/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newProduct),
      });

      const data = await response.json();
      console.log("Server response:", data); 

      if (response.status === 201) {
        alert("Product added successfully");
     
        onProductAdded(data);
        setProductName("");
        setCategoryId("");
        setPrice("");
        setStockQuantity("");
        closeModal();
      } else {
        alert(data.message || "Failed to add product");
      }
    } catch (error) {
      alert("Server error");
    }
  };

  return (
    <>
      {/* <div className="productNodal show" style={{display:'block',position :'initial'}}> */}

      <Modal show={show} onHide={closeModal}>
        <Modal.Header closeButton>
          <Modal.Title>Add New Product</Modal.Title>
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
              <InputGroup.Text style={{ width:'35%'}} >Select Category</InputGroup.Text>
               <Form.Select value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
            <option value="">Select Category</option>
            {categories.map((cat) => (
              <option key={cat.categoryId} value={cat.categoryId}>
                {cat.categoryName}
              </option>
            ))}
          </Form.Select>
            </InputGroup>

            <InputGroup className="mb-3">
              <InputGroup.Text style={{ width:'35%'}}>Price Rs:</InputGroup.Text>
              <FormControl placeholder="Enter Price"
              type="number"
               value={price}
              onChange={(e) => setPrice(e.target.value)}/> 
            </InputGroup>

            <InputGroup className="mb-3">
              <InputGroup.Text style={{ width:'35%'}}>Stock Quantity</InputGroup.Text>
               <FormControl
            placeholder="Enter Stock Quantity"
             type="number"
            value={stockQuantity}
            onChange={(e) => setStockQuantity(e.target.value)}
          />
            </InputGroup>
          </Form>
        <div className="d-flex justify-content-end mt-3">
            <Button onClick={handleSave} variant="success" className="me-2 "> Add </Button>
            <Button   onClick={() => {
                    setProductName("");
                    setCategoryId("");
                    setPrice("");
                    setStockQuantity("");
                    closeModal();
              }} variant="dark" className="me-2 "> Cancel </Button>

        </div>
           
                 
        </Modal.Body>
      </Modal>

      {/* </div> */}
    </>
  );
}

export default ProductModal;
