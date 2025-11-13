import { Button, Form, FormGroup, FormText, Input, Label } from "reactstrap";


const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=[\]{};:'"\\|,.<>/?]).{8,}$/;

export default function Login() {
  return (
    <>
    <Form>
  <FormGroup>
    <Label for="exampleEmail">
      Email
    </Label>
    <Input
      id="exampleEmail"
      name="email"
      placeholder="Emailinizi giriniz" 
      type="email"
    />
  </FormGroup>
  <FormGroup>
    <Label for="examplePassword">
      Şifre
    </Label>
    <Input
      id="examplePassword"
      name="password"
      placeholder="Şifrenizi giriniz"
      type="password"
    />
  </FormGroup>
  
  <FormGroup
    check
    inline
  >
    <Input type="checkbox" />
    <Label check>
      Kabul Ediyorum
    </Label>
  </FormGroup>
  
  <Button>
    Submit
  </Button>
</Form>
    </>
)}
