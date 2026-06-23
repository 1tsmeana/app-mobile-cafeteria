import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function LimparDados() {
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.removeItem("lumeCoffeeUsuarios");
    localStorage.removeItem("lumeCoffeeUsuarioAtivo");
    localStorage.removeItem("lumeCoffeePerfil");
    navigate("/autenticacao", { replace: true });
  }, [navigate]);

  return null;
}
