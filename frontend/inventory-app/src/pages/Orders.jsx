import { Navbar, Nav, Form } from "react-bootstrap";
import { Button, Container, Table } from "react-bootstrap";
{
  /* <FontAwesomeIcon icon={byPrefixAndName.fas['circle-plus']} /> */
}
import { FaPlusCircle } from "react-icons/fa";
import { useState } from "react";
import OrderModal from "../components/OrderModal";

function Orders() {

  const [showOrderModal, setShowOrderModal] = useState(false);

  return (
    <>
      <Navbar expand="lg" className="bg-body-tertiary">
        <Container>
          <Nav className="me-auto align-items-center">
            <Button
              onClick={() => setShowOrderModal(true)}
              variant="primary"
              className="me-3"
            >
          
              Add New Order <FaPlusCircle className="mx-2" />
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
                    <th>Order Id</th>
                    <th>Customer Id</th>
                    <th>Product Id</th>
                    <th>Quantity</th>
                    <th>Price</th>
                    <th colSpan={3}></th>
                    
                </tr>
                

            </thead>
            <tbody>
                <tr>
                    <td>O01</td>
                    <td>C01</td>
                    <td> P01</td>
                    <td>20</td>
                    <td>Rs.30,000</td>
                    <td><Button variant="outline-primary">View</Button></td>
                    <td><Button variant="outline-success">Edit</Button></td>
                    <td><Button variant="outline-danger">Delete</Button></td>
                </tr>


                <tr>
                    <td>002</td>
                    <td>Product 02</td>
                    <td> Category 02</td>
                    <td>30,000</td>
                    <td>40</td>
                    <td><Button variant="outline-primary">View</Button></td>
                    <td><Button variant="outline-success">Edit</Button></td>
                    <td><Button variant="outline-danger">Delete</Button></td>
                </tr>
            </tbody>
        

        </Table>

      </div>
       
      <OrderModal show={showOrderModal} closeOrderModal={() => setShowOrderModal(false)} />

    </>
  );
}

export default Orders;
