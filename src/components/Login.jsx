import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Form, FormGroup, Input, Label } from "reactstrap";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=[\]{};:'"\\|,.<>/?]).{8,}$/;

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [touched, setTouched] = useState({ email: false, password: false, accepted: false });

  const emailError = useMemo(() => {
    if (!touched.email) return "";
    if (!email) return "Email gerekli";
    if (!emailRegex.test(email)) return "Geçerli bir email girin";
    return "";
  }, [email, touched.email]);

  const passwordError = useMemo(() => {
    if (!touched.password) return "";
    if (!password) return "Şifre gerekli";
    if (!strongPasswordRegex.test(password)) return "Şifre: en az 8 karakter, 1 büyük harf, 1 küçük harf, 1 rakam, 1 özel karakter";
    return "";
  }, [password, touched.password]);

  const acceptedError = useMemo(() => {
    if (!touched.accepted) return "";
    if (!accepted) return "Şartları kabul etmelisiniz";
    return "";
  }, [accepted, touched.accepted]);

  const isFormValid = !emailError && !passwordError && !acceptedError && email && password && accepted;

  function handleSubmit(e) {
    e.preventDefault();
    // submit sırasında tüm touched true yapılır
    setTouched({ email: true, password: true, accepted: true });
    if (!isFormValid) return;
    navigate("/success");
  }

  return (
    <Form onSubmit={handleSubmit} noValidate>
      <FormGroup>
        <Label for="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="Emailinizi giriniz"
          value={email}
          data-cy="email"
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, email: true }))}
        />
        {emailError && <div id="email-error" role="alert">{emailError}</div>}
      </FormGroup>

      <FormGroup>
        <Label for="password">Şifre</Label>
        <Input
          id="password"
          name="password"
          type="password"
          placeholder="Şifrenizi giriniz"
          value={password}
          data-cy="password"
          onChange={(e) => setPassword(e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, password: true }))}
        />
        {passwordError && <div id="password-error" role="alert">{passwordError}</div>}
      </FormGroup>

      <FormGroup check>
        <Input
          id="accepted"
          type="checkbox"
          checked={accepted}
          data-cy="accepted"
          onChange={(e) => {
            setAccepted(e.target.checked);
            setTouched((t) => ({ ...t, accepted: true }));
          }}
        />
        <Label for="accepted" check>
          Kabul Ediyorum
        </Label>
        {acceptedError && <div id="accepted-error" role="alert">{acceptedError}</div>}
      </FormGroup>

      <Button type="submit" data-cy="submit" disabled={!isFormValid}>
        Gönder
      </Button>
    </Form>
  );
}