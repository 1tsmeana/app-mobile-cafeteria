import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  User,
} from "lucide-react";

import logo from "../assets/logo.png";
import "./FaleConosco.css";

export default function FaleConosco() {
  const navigate = useNavigate();
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [aviso, setAviso] = useState("");

  const enviarMensagem = (event) => {
    event.preventDefault();
    setAviso("Mensagem enviada com sucesso. Em breve entraremos em contato.");
    setNome("");
    setEmail("");
    setMensagem("");
  };

  return (
    <div className="contatoPage">
      <div className="contatoContainer">
        <header className="contatoTopo">
          <button
            className="contatoVoltar"
            onClick={() => navigate("/cardapio")}
            aria-label="Voltar"
          >
            <ArrowLeft size={20} />
          </button>

          <img src={logo} alt="Luma Coffee" className="contatoLogo" />

          <div className="contatoCabecalhoTexto">
            <span>Atendimento</span>
            <h1>Fale conosco</h1>
          </div>
        </header>

        <main className="contatoConteudo">
          {aviso && (
            <div className="contatoAviso">
              <CheckCircle size={18} />
              <span>{aviso}</span>
            </div>
          )}

          <section className="contatoCards">
            <div className="contatoCard">
              <Phone size={19} />
              <div>
                <strong>Telefone</strong>
                <span>(21) 99999-9999</span>
              </div>
            </div>

            <div className="contatoCard">
              <Mail size={19} />
              <div>
                <strong>E-mail</strong>
                <span>contato@lumecoffee.com</span>
              </div>
            </div>

            <div className="contatoCard">
              <Clock size={19} />
              <div>
                <strong>Horario</strong>
                <span>Todos os dias, 8h as 20h</span>
              </div>
            </div>

            <div className="contatoCard">
              <MapPin size={19} />
              <div>
                <strong>Endereco</strong>
                <span>Rua Ibituruna, 108 - Tijuca, RJ</span>
              </div>
            </div>
          </section>

          <section className="contatoFormularioBox">
            <div className="contatoSecaoTitulo">
              <MessageSquare size={18} />
              <h2>Enviar mensagem</h2>
            </div>

            <form className="contatoForm" onSubmit={enviarMensagem}>
              <label className="contatoCampo">
                <span>Nome</span>
                <div>
                  <User size={16} />
                  <input
                    type="text"
                    required
                    value={nome}
                    onChange={(event) => setNome(event.target.value)}
                  />
                </div>
              </label>

              <label className="contatoCampo">
                <span>E-mail</span>
                <div>
                  <Mail size={16} />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                  />
                </div>
              </label>

              <label className="contatoCampo">
                <span>Mensagem</span>
                <div className="contatoTextareaBox">
                  <MessageSquare size={16} />
                  <textarea
                    required
                    rows={4}
                    value={mensagem}
                    onChange={(event) => setMensagem(event.target.value)}
                  />
                </div>
              </label>

              <button className="contatoBotao" type="submit">
                <Send size={17} />
                Enviar
              </button>
            </form>
          </section>
        </main>
      </div>
    </div>
  );
}
