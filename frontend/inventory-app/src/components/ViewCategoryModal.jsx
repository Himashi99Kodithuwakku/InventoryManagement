import {
  Modal,
  Table,
  Button,
} from "react-bootstrap";


import EditCategoryModal from "./EditCategoryModal";
import { useEffect, useState } from "react";

function ViewCategoryModal({ show, closeViewModal }) {

  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);


  useEffect(() => {
   if (show) fetchCategories();
  }, [show]);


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

    const deleteCategory = async (id) => {
        if (!window.confirm("Delete this category?")) return;

        try {
        const res = await fetch(`http://localhost:8000/api/categories/${id}`, {
            method: "DELETE",
        });

        const data = await res.json();
        if (res.ok) {
            alert("Category deleted!");
            fetchCategories();
        } else {
            alert(data.message || "Delete failed");
        }

        } catch (err) {
        console.log(err);
        alert("Server error");
        }
    };

  return (
    <>

      <Modal show={show} onHide={closeViewModal} size="xl">
        <Modal.Header closeButton>
          <Modal.Title>View All Categories</Modal.Title>
        </Modal.Header>

        <Modal.Body>
           <div className="d-flex justify-content-center mt-5 mx-5 w-70 ">
                <Table bordered hover>
                    <thead>
                        <tr>
                        <th>Category Id</th>
                        <th>Category Name</th>
                        <th colSpan={2}></th>
                        </tr>
                    </thead>
                    <tbody>
                        {categories.map(category =>(
                        <tr key={category.categoryId}>
                            <td>{category.categoryId} </td>
                            <td>{category.categoryName} </td>

                    
                        <td>
                            <Button
                            variant="outline-success"
                            onClick={() => {setSelectedCategory(category);
                                  setShowEditModal(true);
                            }
                                
                            }
                            
                            className="me-3"
                            >
                            Edit
                            </Button>
                        </td>
                        <td>
                            <Button  onClick={() => deleteCategory(category.categoryId)} variant="outline-danger">Delete</Button>
                        </td>
                        </tr>

                        ))}

                    
                    </tbody>
                </Table>
        </div>
        </Modal.Body>
      </Modal>

      <EditCategoryModal
        show={showEditModal}
        closeECatModal={() => setShowEditModal(false)}
        category={selectedCategory}
        onCategoryUpdated={fetchCategories}
      />


    </>
  );
}

export default ViewCategoryModal;
