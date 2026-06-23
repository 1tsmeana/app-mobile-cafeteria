import { useMemo, useState } from "react";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle,
  Clock,
  Home,
  Info,
  Minus,
  Plus,
  Sun,
  Users,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

import logoImg from "../assets/logo.png";
import areaInterna from "../assets/area-interna.png";
import areaExterna from "../assets/area-externa.png";
import LogoVisa from "../assets/Logo-Visa.png";
import LogoMasterCard from "../assets/Logo-MasterCard.png";
import LogoHipercard from "../assets/Logo-Hipercard.png";
import LogoElo from "../assets/Logo-Elo.png";
import "./ReservaMesa.css";

const CHAVE_RESERVAS = "lumeCoffeeReservas";

const horarios = [
  "8:30",
  "9:00",
  "9:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
];

const carregarReservas = () => {
  try {
    const reservasSalvas = localStorage.getItem(CHAVE_RESERVAS);
    return reservasSalvas ? JSON.parse(reservasSalvas) : [];
  } catch {
    return [];
  }
};

const salvarReservas = (reservas) => {
  localStorage.setItem(CHAVE_RESERVAS, JSON.stringify(reservas));
};

const hoje = () => new Date().toISOString().split("T")[0];

const formatarData = (data) => {
  if (!data) {
    return "";
  }

  return new Date(`${data}T12:00:00`).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};

export default function ReservaMesa() {
  const navigate = useNavigate();
  const { id } = useParams();
  const reservaEditando = useMemo(
    () => carregarReservas().find((reserva) => String(reserva.id) === String(id)),
    [id]
  );

  const [ambiente, setAmbiente] = useState(reservaEditando?.ambiente || "interna");
  const [data, setData] = useState(reservaEditando?.data || hoje());
  const [quantidadePessoas, setQuantidadePessoas] = useState(
    reservaEditando?.pessoas || 2
  );
  const [horario, setHorario] = useState(reservaEditando?.horario || "8:30");
  const [reservaConfirmada, setReservaConfirmada] = useState(null);
  const [mostrarConfirmacao, setMostrarConfirmacao] = useState(false);

  const alterarPessoas = (mudanca) => {
    setQuantidadePessoas((valorAtual) => {
      const novoValor = valorAtual + mudanca;
      return Math.min(8, Math.max(1, novoValor));
    });
  };

  const abrirConfirmacaoReserva = () => {
    if (!data) {
      alert("Escolha um dia para continuar.");
      return;
    }

    setMostrarConfirmacao(true);
  };

  const finalizarReserva = () => {
    const reservasAtuais = carregarReservas();
    const reserva = {
      id: reservaEditando?.id || Date.now(),
      ambiente,
      data,
      pessoas: quantidadePessoas,
      horario,
      status: reservaEditando ? "Reserva atualizada" : "Reserva solicitada",
      criadaEm: reservaEditando?.criadaEm || new Date().toISOString(),
    };

    if (reservaEditando) {
      salvarReservas(
        reservasAtuais.map((item) => (item.id === reservaEditando.id ? reserva : item))
      );
    } else {
      salvarReservas([reserva, ...reservasAtuais]);
    }

    setReservaConfirmada(reserva);
    setMostrarConfirmacao(false);
  };

  const ambienteSelecionado = ambiente === "interna" ? "area interna" : "area externa";
  const estaEditando = Boolean(reservaEditando);

  return (
    <div className="reservaPage">
      <div className="reservaContainer">
        <header className="reservaHeader">
          <button
            className="reservaVoltar"
            onClick={() => navigate(estaEditando ? "/reservas" : "/cardapio")}
            aria-label="Voltar"
          >
            <ArrowLeft size={20} />
          </button>
          <h1>{estaEditando ? "Editar reserva" : "Reservar mesa"}</h1>
        </header>

        {reservaConfirmada ? (
          <main className="reservaConfirmacao">
            <CheckCircle size={54} />
            <h2>{estaEditando ? "Reserva atualizada" : "Reserva solicitada"}</h2>
            <p>
              {reservaConfirmada.pessoas} pessoas, {ambienteSelecionado}, dia{" "}
              {formatarData(reservaConfirmada.data)} as {reservaConfirmada.horario}.
            </p>
            <div className="reservaConfirmacaoAcoes">
              <button onClick={() => navigate("/reservas")}>Ver minhas reservas</button>
              <button className="reservaBotaoClaro" onClick={() => navigate("/cardapio")}>
                Voltar ao inicio
              </button>
            </div>
          </main>
        ) : (
          <main className="reservaConteudo">
            <section className="reservaEtapa">
              <div className="reservaEtapaTitulo">
                <Home size={21} />
                <span>1.</span>
                <strong>Escolha o ambiente</strong>
              </div>

              <div className="ambientesLista">
                <button
                  className={
                    ambiente === "interna" ? "ambienteCard selecionado" : "ambienteCard"
                  }
                  onClick={() => setAmbiente("interna")}
                >
                  <img src={areaInterna} alt="Area interna" />
                  <span>
                    <Home size={24} />
                    <strong>AREA INTERNA</strong>
                  </span>
                </button>

                <button
                  className={
                    ambiente === "externa" ? "ambienteCard selecionado" : "ambienteCard"
                  }
                  onClick={() => setAmbiente("externa")}
                >
                  <img src={areaExterna} alt="Area externa" />
                  <span>
                    <Sun size={24} />
                    <strong>AREA EXTERNA</strong>
                  </span>
                </button>
              </div>
            </section>

            <section className="reservaEtapa">
              <div className="reservaEtapaTitulo">
                <CalendarDays size={21} />
                <span>2.</span>
                <strong>Escolha um dia</strong>
              </div>

              <label className="reservaData">
                <CalendarDays size={18} />
                <input
                  type="date"
                  min={hoje()}
                  value={data}
                  onChange={(event) => setData(event.target.value)}
                />
              </label>
            </section>

            <section className="reservaEtapa">
              <div className="reservaEtapaTitulo">
                <Users size={21} />
                <span>3.</span>
                <strong>Quantidade de pessoas</strong>
              </div>

              <div className="pessoasControle">
                <button onClick={() => alterarPessoas(-1)} aria-label="Diminuir pessoas">
                  <Minus size={17} />
                </button>
                <div>
                  <strong>{quantidadePessoas}</strong>
                  <span>{quantidadePessoas === 1 ? "pessoa" : "pessoas"}</span>
                </div>
                <button onClick={() => alterarPessoas(1)} aria-label="Aumentar pessoas">
                  <Plus size={17} />
                </button>
              </div>
            </section>

            <section className="reservaEtapa">
              <div className="reservaEtapaTitulo">
                <Clock size={21} />
                <span>4.</span>
                <strong>Escolha o horario</strong>
              </div>

              <div className="opcoesReserva horariosOpcoes">
                {horarios.map((opcao) => (
                  <button
                    key={opcao}
                    className={horario === opcao ? "opcaoAtiva" : ""}
                    onClick={() => setHorario(opcao)}
                  >
                    {opcao}
                  </button>
                ))}
              </div>
            </section>

            <div className="reservaAviso">
              <Info size={18} />
              <span>A mesa sera definida pela cafeteria no momento da reserva.</span>
            </div>

            <button className="reservaContinuar" onClick={abrirConfirmacaoReserva}>
              {estaEditando ? "Salvar alteracoes" : "Continuar"}
            </button>
          </main>
        )}

        {mostrarConfirmacao && (
          <div className="reservaModalOverlay" onClick={() => setMostrarConfirmacao(false)}>
            <div className="reservaModal" onClick={(event) => event.stopPropagation()}>
              <CheckCircle size={42} />
              <h2>{estaEditando ? "Confirmar alteracao?" : "Confirmar reserva?"}</h2>
              <p>
                {quantidadePessoas} {quantidadePessoas === 1 ? "pessoa" : "pessoas"},{" "}
                {ambienteSelecionado}, dia {formatarData(data)} as {horario}.
              </p>

              <div className="reservaModalAcoes">
                <button
                  className="reservaModalCancelar"
                  onClick={() => setMostrarConfirmacao(false)}
                >
                  Voltar
                </button>
                <button onClick={finalizarReserva}>
                  {estaEditando ? "Confirmar alteracao" : "Confirmar reserva"}
                </button>
              </div>
            </div>
          </div>
        )}

        <footer className="reservaFooter">
          <img src={logoImg} alt="Luma Coffee" className="reservaFooterLogo" />

          <div className="reservaFooterInfo">
            <div>
              <h4>Institucional</h4>
              <p>Historia</p>
            </div>

            <div>
              <h4>Contato</h4>
              <p>Fale conosco</p>
            </div>
          </div>

          <div className="reservaFooterLinha"></div>

          <p className="reservaCompraSegura">Compre seguro</p>

          <div className="reservaPagamentos">
            <img src={LogoVisa} alt="Visa" />
            <img src={LogoMasterCard} alt="MasterCard" />
            <img src={LogoHipercard} alt="Hipercard" />
            <img src={LogoElo} alt="Elo" />
          </div>

          <div className="reservaFooterLinha"></div>

          <p className="reservaDireitos">Todos os direitos reservados</p>
        </footer>
      </div>
    </div>
  );
}
