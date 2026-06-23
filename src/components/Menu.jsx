import {
  User,
  ShoppingBag,
  CalendarDays,
  CircleHelp,
  MessageSquare,
  LogOut,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import "./Menu.css";
import { primeiroNome, sairDaConta } from "../utils/auth";

export default function Menu({
  fecharMenu,
  usuario,
  exigirLogin,
}) {
  const navigate = useNavigate();
  const estaLogado = Boolean(usuario);
  const nomeMenu = usuario?.nome || "Convidado";
  const enderecoMenu = usuario?.endereco || "Rua Ibituruna, 108 - Tijuca, RJ";

  const navegarAreaProtegida = (rota) => {
    if (!estaLogado) {
      exigirLogin();
      return;
    }

    navigate(rota);
    fecharMenu();
  };

  return (
    <div
      className="overlay"
      onClick={fecharMenu}
    >
      <div
        className="menuDrawer"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="menuHeader">
          <h2>{estaLogado ? nomeMenu : primeiroNome(nomeMenu)}</h2>
          <p>{enderecoMenu}</p>
        </div>

        <div className="menuSection">
          <h3>MINHA CONTA</h3>

          <div
            className="menuItem"
            onClick={() => navegarAreaProtegida("/perfil")}
          >
            <User size={20} />
            <span>Minha conta</span>
          </div>

          <div
            className="menuItem"
            onClick={() => navegarAreaProtegida("/pedidos")}
          >
            <ShoppingBag size={20} />
            <span>Meus pedidos</span>
          </div>

          <div
            className="menuItem"
            onClick={() => navegarAreaProtegida("/reserva")}
          >
            <CalendarDays size={20} />
            <span>Reservar mesa</span>
          </div>

          <div
            className="menuItem"
            onClick={() => navegarAreaProtegida("/reservas")}
          >
            <CalendarDays size={20} />
            <span>Minhas reservas</span>
          </div>
        </div>

        <div className="menuSection">
          <h3>ATENDIMENTO</h3>

          <div
            className="menuItem"
            onClick={() => {
              navigate("/ajuda");
              fecharMenu();
            }}
          >
            <CircleHelp size={20} />
            <span>Central de ajuda</span>
          </div>

          <div
            className="menuItem"
            onClick={() => {
              navigate("/contato");
              fecharMenu();
            }}
          >
            <MessageSquare size={20} />
            <span>Fale conosco</span>
          </div>
        </div>

        <div
          className="menuLogout"
          onClick={() => {
            if (estaLogado) {
              sairDaConta();
            }
            navigate("/autenticacao");
            fecharMenu();
          }}
        >
          <LogOut size={20} />
          <span>{estaLogado ? "Sair" : "Entrar"}</span>
        </div>
      </div>
    </div>
  );
}
