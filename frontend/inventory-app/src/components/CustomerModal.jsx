import {
  Modal,
  Form,
  InputGroup,
  FormControl,
  Dropdown,
  DropdownButton,
  Button,
} from "react-bootstrap";
import InputGroupText from "react-bootstrap/esm/InputGroupText";

function CustomerModal({ show, closeCusModal }) {
  return (
    <>
   

      <Modal show={show} onHide={closeCusModal}>
        <Modal.Header closeButton>
          <Modal.Title>Add New Customer</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form>

            <InputGroup className="mb-3">
              <InputGroupText style={{ width:'35%'}}>Customer Name</InputGroupText>
              <FormControl placeholder="Enter Customer Name"/> 
            </InputGroup>

            <InputGroup className="mb-3">
              <InputGroupText style={{ width:'35%'}}>Phone No </InputGroupText>
              <FormControl placeholder="07XXXXXXX"/> 
            </InputGroup>

          </Form>
        <div className="d-flex justify-content-end mt-3">
            <Button type="submit" variant="success" className="me-2 "> Add</Button>
            <Button onClick={closeCusModal}  variant="dark" className="me-2 "> Cancel </Button>

        </div>
           
                 
        </Modal.Body>
      </Modal>

      {/* </div> */}
    </>
  );
}

export default CustomerModal;
