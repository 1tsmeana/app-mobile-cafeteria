import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  ChevronDown,
  CircleHelp,
  Clock,
  Coffee,
  Mail,
  MessageSquare,
  ShoppingBag,
} from "lucide-react";

import logo from "../assets/logo.png";
import "./CentralAjuda.css";

const assuntos = [
  {
    icone: ShoppingBag,
    titulo: "Pedidos",
    texto: "Acompanhe seus pedidos, revise itens do carrinho e confira o status antes da retirada.",
  },
  {
    icone: CalendarDays,
    titulo: "Reservas",
    texto: "Veja como reservar mesa, alterar horario e consultar suas reservas ativas.",
  },
  {
    icone: Coffee,
    titulo: "Cardapio",
    texto: "Tire duvidas sobre bebidas, acompanhamentos, acessorios e disponibilidade dos produtos.",
  },
];

const perguntas = [
  {
    pergunta: "Preciso ter conta para fazer pedido?",
    resposta:
      "Sim. O login ajuda a salvar seus pedidos, reservas e informacoes para atendimento.",
  },
  {
    pergunta: "Como altero uma reserva?",
    resposta:
      "Entre em Minhas reservas, escolha a reserva desejada e ajuste as informacoes enquanto ela ainda estiver ativa.",
  },
  {
    pergunta: "Onde vejo meus pedidos anteriores?",
    resposta:
      "No menu hamburguer, toque em Meus pedidos. Ali ficam os pedidos finalizados na sua conta.",
  },
  {
    pergunta: "Como entro em contato com a cafeteria?",
    resposta:
      "Use a tela Fale conosco para enviar uma mensagem ou consulte telefone, e-mail e horario de atendimento.",
  },
];

export default function CentralAjuda() {
  const navigate = useNavigate();
  const [perguntaAberta, setPerguntaAberta] = useState(0);

  return (
    <div className="ajudaPage">
      <div className="ajudaContainer">
        <header className="ajudaTopo">
          <button
            className="ajudaVoltar"
            onClick={() => navigate("/cardapio")}
            aria-label="Voltar"
          >
            <ArrowLeft size={20} />
          </button>

          <img src={logo} alt="Luma Coffee" className="ajudaLogo" />

          <div className="ajudaCabecalhoTexto">
            <span>Atendimento</span>
            <h1>Central de ajuda</h1>
          </div>
        </header>

        <main className="ajudaConteudo">
          <section className="ajudaResumo">
            <div>
              <CircleHelp size={20} />
              <strong>Como podemos ajudar?</strong>
            </div>
            <p>Comece pelos assuntos mais procurados ou fale com a equipe quando precisar.</p>
          </section>

          <section className="ajudaAssuntos">
            {assuntos.map((assunto) => {
              const Icone = assunto.icone;

              return (
                <article className="ajudaAssuntoCard" key={assunto.titulo}>
                  <Icone size={19} />
                  <div>
                    <h2>{assunto.titulo}</h2>
                    <p>{assunto.texto}</p>
                  </div>
                </article>
              );
            })}
          </section>

          <section className="ajudaFaq">
            <div className="ajudaSecaoTitulo">
              <MessageSquare size={18} />
              <h2>Perguntas frequentes</h2>
            </div>

            {perguntas.map((item, index) => {
              const aberta = perguntaAberta === index;

              return (
                <article className="ajudaPergunta" key={item.pergunta}>
                  <button
                    type="button"
                    onClick={() => setPerguntaAberta(aberta ? null : index)}
                    aria-expanded={aberta}
                  >
                    <span>{item.pergunta}</span>
                    <ChevronDown className={aberta ? "ajudaSeta aberta" : "ajudaSeta"} size={18} />
                  </button>
                  {aberta && <p>{item.resposta}</p>}
                </article>
              );
            })}
          </section>

          <section className="ajudaContatoRapido">
            <div>
              <Clock size={18} />
              <span>Atendimento todos os dias, 8h as 20h</span>
            </div>
            <button type="button" onClick={() => navigate("/contato")}>
              <Mail size={17} />
              Fale conosco
            </button>
          </section>
        </main>
      </div>
    </div>
  );
}
