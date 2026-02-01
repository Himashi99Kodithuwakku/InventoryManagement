import { Navbar, Nav, NavDropdown, Form } from "react-bootstrap";
import { Button, Container, Table } from "react-bootstrap";
{
  /* <FontAwesomeIcon icon={byPrefixAndName.fas['circle-plus']} /> */
}
import { FaPlusCircle } from "react-icons/fa";
import { useState } from "react";

import CustomerModal from "../components/customerModal";
import EditProduct from "../components/EditProduct";

function Customers() {

  const [showPEditModal, setShowPEditModal] = useState(false);
  const [showCusModal, setShowCusModal] = useState(false);

  return (
    <>
      <Navbar expand="lg" className="bg-body-tertiary">
        <Container>
          <Nav className="me-auto align-items-center">
            <Button
              onClick={() => setShowCusModal(true)}
              variant="primary"
              className="me-3"
            >
              
              Add New Customer <FaPlusCircle className="mx-2" />
            </Button>
          

        
          </Nav>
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
              <th>Customer Id</th>
              <th>Customer Name</th>
              <th>Customer Telephone No</th>
              <th colSpan={2}></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>C01</td>
              <td>Jhon</td>
              <td> 077689456</td>
            <td>
                <Button
                  variant="outline-success"
                  onClick={() => setShowPEditModal(true)}
                  className="me-3"
                >
                  Edit
                </Button>
              </td>
              <td>
                <Button variant="outline-danger">Delete</Button>
              </td>
            </tr>

            <tr>
              <td>C02</td>
              <td>Jhon</td>
              <td> 077689456</td>
              <td>
                <Button variant="outline-success">Edit</Button>
              </td>
              <td>
                <Button variant="outline-danger">Delete</Button>
              </td>
            </tr>
          </tbody>
        </Table>
      </div>

      <CustomerModal show={showCusModal} closeCusModal={() => setShowCusModal(false)} />

      <EditProduct show={showPEditModal} closePEditModal={() => setShowPEditModal(false)} />

    </>
  );
}

export default Customers;
