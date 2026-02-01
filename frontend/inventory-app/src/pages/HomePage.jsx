import { Navbar, Nav, NavDropdown, Form } from "react-bootstrap";
import { Button, Container, Table } from "react-bootstrap";
{
  /* <FontAwesomeIcon icon={byPrefixAndName.fas['circle-plus']} /> */
}
import { FaPlusCircle } from "react-icons/fa";
import { useState } from "react";
import ProductModal from "../components/productModal";
import CategoryModal from "../components/CategoryModal";
import { Link } from "react-router-dom";

function HomePage() {
  const [showModal, setShowModal] = useState(false);
  const [showCatModal, setShowCatModal] = useState(false);

  return (
    <>
      <Navbar expand="lg" className="bg-body-tertiary">
        <Container>
          <Nav className="me-auto align-items-center mx-4">
           
           
          
            <Nav.Link className="mx-4" as={Link} to="/ProductPage">
              Products
            </Nav.Link>

             <Nav.Link className="mx-4" as={Link} to="/Orders">
              Orders
            </Nav.Link>

             <Nav.Link className="mx-4" as={Link} to="/Customers">
              Customers
            </Nav.Link>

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

      <Table></Table>
      <ProductModal show={showModal} closeModal={() => setShowModal(false)} />
      <CategoryModal
        show={showCatModal}
        closeCatModal={() => setShowCatModal(false)}
      />
    </>
  );
}

export default HomePage;
