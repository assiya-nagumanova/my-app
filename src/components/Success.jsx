import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "reactstrap";

export default function Success() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Başarılı</h1>
      <p>İşlem başarıyla tamamlandı.</p>

      <div>
        <Button type="button" onClick={() => navigate("/")}>
          Girişe Dön
        </Button>
      </div>
    </div>
  );
}