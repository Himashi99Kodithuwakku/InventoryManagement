import Form from "react-bootstrap/Form";
import InputGroup from "react-bootstrap/InputGroup";
import Button from "react-bootstrap/Button";
import { useState } from "react";
import Alert from "react-bootstrap/Alert";
import { useNavigate } from "react-router-dom";

function UserLogin() {
  const [userName, setUserName] = useState("");
  const [userPassword, setUserPassword] = useState("");
  const navigate = useNavigate();
  const [alert, setAlert] = useState({ show: false, message: "", variant: "" });

  const userLogin = async(e) => {
    e.preventDefault();

    if (!userName  || !userPassword ) {
      setAlert({
        show: true,
        message: "Please Fill the Username and Password",
        variant: "danger",
        
      });
      return;
    }

    console.log("Sending login data:", { username: userName, password: userPassword });

    try{
      const response = await fetch("http://localhost:8000/api/login",{
        method: "POST",
        headers:{ "Content-Type": "application/json" },
        credentials: "include", 
        body:JSON.stringify({username:userName, password: userPassword}),
      });

      const data= await response.json();
     
      if(response.status === 200){
        setAlert({show:true, message:data.message, variant:"success"});
        setTimeout(() => navigate("/HomePage"), 300);
      }else{
      setAlert({show:true, message:data.message, variant:"danger"});
    }
      

    }catch(error){
      setAlert({show:true, message:"Server Error", variant:"danger"});
    }
  
  };

  return (
    <>
       {alert.show && (
          <Alert
            variant={alert.variant}
            onClose={() => setAlert({ ...alert, show: false })}
            dismissible
            className="d-flex justify-content-center top-50 w-100 "
             
          >
            {alert.message}
          </Alert>
        )}
      <div className="d-flex justify-content-center align-items-center vh-100  mx-5 my-5" >
     
        <Form onSubmit={userLogin} className="p-4 shadow rounded w-25 h-30">
          <h4 className="mb-3 text-center">Login</h4>
          <hr className="mb-5" />
          <InputGroup>
            <Form.Control
              type="text"
              name="user_name"
              placeholder="Enter Username"
              value={userName}
              className="mb-3 form-control"
              onChange={(e) => setUserName(e.target.value)}
            />
          </InputGroup>
          <InputGroup>
            <Form.Control
              type="password"
              name="user_password"
              placeholder="Enter Password"
              value={userPassword}
              className="mb-5 form-control"
              onChange={(e) => setUserPassword(e.target.value)}
            />
          </InputGroup>
          <div className="d-flex justify-content-center align-items-center">
              <Button type="submit" variant="success" className="w-75">
            Login
          </Button>
          </div>
          
        </Form>
      </div>
    </>
  );
}

export default UserLogin;
