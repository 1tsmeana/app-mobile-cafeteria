import { useMemo, useState } from "react";
import { ArrowLeft, CalendarCheck, CalendarDays, Edit3, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

import logo from "../assets/logo.png";
import "./MinhasReservas.css";

const CHAVE_RESERVAS = "lumeCoffeeReservas";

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

const formatarData = (data) =>
  new Date(`${data}T12:00:00`).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

const ambienteLabel = (ambiente) =>
  ambiente === "interna" ? "Ambiente interno" : "Varanda externa";

export default function MinhasReservas() {
  const navigate = useNavigate();
  const [reservas, setReservas] = useState(carregarReservas);
  const [reservaParaCancelar, setReservaParaCancelar] = useState(null);

  const reservasAtivas = useMemo(
    () => reservas.filter((reserva) => reserva.status !== "Cancelada"),
    [reservas]
  );

  const cancelarReserva = () => {
    if (!reservaParaCancelar) {
      return;
    }

    const reservasAtualizadas = reservas.map((reserva) =>
      reserva.id === reservaParaCancelar.id
        ? { ...reserva, status: "Cancelada" }
        : reserva
    );

    setReservas(reservasAtualizadas);
    salvarReservas(reservasAtualizadas);
    setReservaParaCancelar(null);
  };

  return (
    <div className="minhasReservasPage">
      <div className="minhasReservasContainer">
        <header className="minhasReservasTopo">
          <button
            className="minhasReservasVoltar"
            onClick={() => navigate("/cardapio")}
            aria-label="Voltar"
          >
            <ArrowLeft size={20} />
          </button>

          <img src={logo} alt="Luma Coffee" className="minhasReservasLogo" />

          <div className="minhasReservasTitulo">
            <span>Agenda</span>
            <h1>Minhas reservas</h1>
          </div>
        </header>

        <main className="minhasReservasConteudo">
          {reservasAtivas.length === 0 ? (
            <section className="reservasVazio">
              <CalendarDays size={46} />
              <h2>Nenhuma reserva ativa</h2>
              <p>Quando voce reservar uma mesa, os detalhes aparecem aqui.</p>
              <button onClick={() => navigate("/reserva")}>Reservar mesa</button>
            </section>
          ) : (
            <>
              <section className="reservasResumo">
                <div>
                  <span>Reservas ativas</span>
                  <strong>{reservasAtivas.length}</strong>
                </div>
                <button onClick={() => navigate("/reserva")}>Nova reserva</button>
              </section>

              <div className="reservasLista">
                {reservasAtivas.map((reserva) => (
                  <article className="reservaCard" key={reserva.id}>
                    <div className="reservaCardTopo">
                      <div className="reservaCardIcone">
                        <CalendarCheck size={20} />
                      </div>

                      <div>
                        <h2>{formatarData(reserva.data)}</h2>
                        <p>{reserva.horario} - {reserva.pessoas} pessoas</p>
                      </div>
                    </div>

                    <div className="reservaCardInfo">
                      <span>Ambiente</span>
                      <strong>{ambienteLabel(reserva.ambiente)}</strong>
                    </div>

                    <div className="reservaCardInfo">
                      <span>Status</span>
                      <strong>{reserva.status}</strong>
                    </div>

                    <div className="reservaCardAcoes">
                      <button onClick={() => navigate(`/reserva/${reserva.id}`)}>
                        <Edit3 size={15} />
                        Alterar
                      </button>
                      <button
                        className="reservaCancelar"
                        onClick={() => setReservaParaCancelar(reserva)}
                      >
                        <Trash2 size={15} />
                        Cancelar
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </main>

        {reservaParaCancelar && (
          <div
            className="cancelarReservaOverlay"
            onClick={() => setReservaParaCancelar(null)}
          >
            <div
              className="cancelarReservaModal"
              onClick={(event) => event.stopPropagation()}
            >
              <Trash2 size={40} />
              <h2>Cancelar reserva?</h2>
              <p>
                A reserva de {formatarData(reservaParaCancelar.data)} as{" "}
                {reservaParaCancelar.horario} sera cancelada.
              </p>

              <div className="cancelarReservaAcoes">
                <button
                  className="cancelarReservaVoltar"
                  onClick={() => setReservaParaCancelar(null)}
                >
                  Voltar
                </button>
                <button onClick={cancelarReserva}>Confirmar</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
