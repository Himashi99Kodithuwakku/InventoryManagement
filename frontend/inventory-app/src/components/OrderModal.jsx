import {
  Modal,
  Form,
  InputGroup,
  FormControl,
  Dropdown,
  DropdownButton,
  Button,
  Container,
  Row,
  Col
} from "react-bootstrap";
import InputGroupText from "react-bootstrap/esm/InputGroupText";

function OrderModal({ show, closeOrderModal }) {
  return (
    <>
      {/* <div className="productNodal show" style={{display:'block',position :'initial'}}> */}

      <Modal show={show} onHide={closeOrderModal}>
        <Modal.Header closeButton>
          <Modal.Title>Add New Order</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form>
            <Container>
              <Row>
                <Col>
                  <InputGroup >
                    <DropdownButton
                      variant="outline-secondary"
                      title="Select Customer"
                   
                    >
                      <Dropdown.Item>Customer 01</Dropdown.Item>
                      <Dropdown.Item>Customer 02</Dropdown.Item>
                      <Dropdown.Item>Customer 03</Dropdown.Item>
                      <Dropdown.Item>Customer 04</Dropdown.Item>
                      <Dropdown.Item>Customer 05</Dropdown.Item>
                    </DropdownButton>
                  </InputGroup>
                </Col>
                <Col>
                <div className="d-flex justify-content-end ">
                <Button type="submit" variant="primary">
                    Add Products
                  </Button>
                </div>
                  
                </Col>
              </Row>
             
            </Container>

            <hr></hr>

            <InputGroup className="mb-3">
              <InputGroupText style={{ width: "35%" }}>
                Product Name
              </InputGroupText>
              <FormControl placeholder="Enter Product Name" />
            </InputGroup>

            <InputGroup className="mb-3">
              <InputGroupText style={{ width: "35%" }}>
                Select Category
              </InputGroupText>
              <DropdownButton variant="outline-secondary" title="Category">
                <Dropdown.Item>Category 01</Dropdown.Item>
                <Dropdown.Item>Category 02</Dropdown.Item>
                <Dropdown.Item>Category 03</Dropdown.Item>
                <Dropdown.Item>Category 04</Dropdown.Item>
                <Dropdown.Item>Category 05</Dropdown.Item>
              </DropdownButton>
            </InputGroup>

            <InputGroup className="mb-3">
              <InputGroupText style={{ width: "35%" }}>
                Stock Quantity
              </InputGroupText>
              <FormControl placeholder="Enter Stock Quantity" />
              <Button  variant="dark" className="me-2 "> No of P </Button>
            </InputGroup>

          </Form> 
          <div className="d-flex justify-content-end mt-3">
            <Button type="submit" variant="success" className="me-2 ">
           
              Save
            </Button>
            <Button onClick={closeOrderModal} variant="dark" className="me-2 ">
            
              Cancel
            </Button>
          </div>
        </Modal.Body>
      </Modal>

      {/* </div> */}
    </>
  );
}

export default OrderModal;
