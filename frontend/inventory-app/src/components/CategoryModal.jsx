import {
  Modal,
  Form,
  InputGroup,
  FormControl,
  Button,
} from "react-bootstrap";
import InputGroupText from "react-bootstrap/esm/InputGroupText";
import { useState } from "react";

function CategoryModal({ show, closeCatModal,onCategoryAdded }) {

  const [categoryName, setCategoryName] = useState("");
  const [loading, setLoading] = useState(false);


    const handleSave = async () => {
    if (!categoryName) return alert("Enter category name");

    setLoading(true);

    console.log("Sending category name:", { name: categoryName });

    try {
      const response = await fetch("http://localhost:8000/api/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: categoryName }),
      });

      const data = await response.json();
      console.log("Backend response:", data);

      if (response.status === 201) {
        if(onCategoryAdded)
        onCategoryAdded(data);
        setCategoryName("");
        closeCatModal();
      } else {
        alert(data.message || "Failed to add category");
      }
    } catch (error) {
      alert("Server error");
    }
    setLoading(false);
  };

  return (
    <>
      {/* <div className="productNodal show" style={{display:'block',position :'initial'}}> */}

      <Modal show={show} onHide={closeCatModal}>
        <Modal.Header closeButton>
          <Modal.Title>Add New Category</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form>
            <InputGroup className="mb-3">
              <InputGroupText>Category Name</InputGroupText>
              <FormControl placeholder="Enter Category Name"
              value={categoryName}
              onChange={(e) => setCategoryName(e.target.value)} /> 
            </InputGroup>

          
          </Form>
        <div className="d-flex justify-content-end mt-3">
            <Button onClick={handleSave} variant="success" className="me-2 "> 
                 {loading ? "Saving..." : "Save"}</Button>
            <Button onClick={closeCatModal}  variant="dark" className="me-2 "> Cancel </Button>

        </div>
           
                 
        </Modal.Body>
      </Modal>

      {/* </div> */}
    </>
  );
}

export default CategoryModal;
