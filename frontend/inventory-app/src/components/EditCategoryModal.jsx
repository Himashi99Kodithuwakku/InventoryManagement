import {
  Modal,
  Form,
  InputGroup,
  FormControl,
  Button,
} from "react-bootstrap";

import { useState, useEffect } from "react";


function EditCategoryModal({ show, closeECatModal,category,onCategoryUpdated }) {



  const [categoryName, setCategoryName] = useState("");

    useEffect(() => {
    if (category) {

      setCategoryName(category.categoryName);

    }
  }, [category]);

  const editCategory = async () => {
    const updatedCategory = {
      categoryName,
      
    };

    console.log("Updating category:", updatedCategory);

    try {
      const res = await fetch(`http://localhost:8000/api/categories/${category.categoryId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedCategory),
      });

      const data = await res.json();
      console.log("Server response:", data);

      if (res.ok) {
        alert("Category updated!");
        onCategoryUpdated();
        closeECatModal();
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

      <Modal show={show} onHide={closeECatModal}>
        <Modal.Header closeButton>
          <Modal.Title  >Edit Category</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form>
            <InputGroup className="mb-3">
              <InputGroup.Text style={{ width:'35%'}}>Category Name</InputGroup.Text>
              <FormControl placeholder="Enter Category Name"
              value={categoryName} 
               onChange={(e) => setCategoryName(e.target.value)}/>
             

            </InputGroup>

        
          </Form>
            <div className="d-flex justify-content-end mt-3">
                <Button onClick={editCategory} variant="success" className="me-2 "> Update </Button>
                <Button onClick={closeECatModal}  variant="dark" className="me-2 "> Cancel </Button>

            </div>
           
                 
        </Modal.Body>
      </Modal>

    </>
  );
}

export default EditCategoryModal;
