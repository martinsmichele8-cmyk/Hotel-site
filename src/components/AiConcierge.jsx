import { useEffect, useRef, useState } from "react";
import { Bot, Send, Sparkles, X } from "lucide-react";
import { hotels } from "../data/hotels";

const copy = {
  PT: {
    label: "Assistente Alvora",
    open: "Abrir assistente de viagem",
    close: "Fechar conversa",
    title: "Concierge Alvora",
    status: "Disponível agora",
    placeholder: "Pergunte sobre destinos...",
    send: "Enviar mensagem",
    greeting: "Olá! Posso ajudar a escolher um destino, comparar hotéis ou planejar sua estadia.",
    prompts: ["Onde devo ir?", "Melhor hotel para praia", "Ajude-me a reservar"],
  },
  EN: {
    label: "Alvora Assistant",
    open: "Open travel assistant",
    close: "Close conversation",
    title: "Alvora Concierge",
    status: "Available now",
    placeholder: "Ask about destinations...",
    send: "Send message",
    greeting: "Hello! I can help you choose a destination, compare hotels or plan your stay.",
    prompts: ["Where should I go?", "Best beach hotel", "Help me book"],
  },
  ES: {
    label: "Asistente Alvora",
    open: "Abrir asistente de viajes",
    close: "Cerrar conversación",
    title: "Conserje Alvora",
    status: "Disponible ahora",
    placeholder: "Pregunta por destinos...",
    send: "Enviar mensaje",
    greeting: "¡Hola! Puedo ayudarte a elegir un destino, comparar hoteles o planear tu estancia.",
    prompts: ["¿Dónde puedo ir?", "Mejor hotel de playa", "Ayúdame a reservar"],
  },
  FR: {
    label: "Assistant Alvora",
    open: "Ouvrir l'assistant de voyage",
    close: "Fermer la conversation",
    title: "Concierge Alvora",
    status: "Disponible maintenant",
    placeholder: "Posez une question...",
    send: "Envoyer le message",
    greeting: "Bonjour ! Je peux vous aider à choisir une destination, comparer nos hôtels ou organiser votre séjour.",
    prompts: ["Où partir ?", "Meilleur hôtel en bord de mer", "Aidez-moi à réserver"],
  },
};

export default function AiConcierge({ language }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState([]);
  const logRef = useRef(null);
  const timerRef = useRef(null);
  const text = copy[language] || copy.PT;

  useEffect(() => {
    setMessages([{ role: "assistant", text: text.greeting }]);
  }, [language]);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [messages, typing, open]);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  function getReply(rawMessage) {
    const message = rawMessage.toLowerCase();

    if (/(rio|brasil|brasil|atlântico|atlantico|praia)/i.test(message)) {
      return {
        PT: "O Alvora Palace, no Rio de Janeiro, é minha sugestão para praia e elegância. Suas suítes combinam vistas do Atlântico com uma atmosfera serena.",
        EN: "Alvora Palace in Rio de Janeiro is my suggestion for beach and elegance. Its suites combine Atlantic views with a serene atmosphere.",
        ES: "Alvora Palace en Río de Janeiro es mi elección para playa y elegancia. Sus suites ofrecen vistas al Atlántico en un ambiente sereno.",
        FR: "L'Alvora Palace à Rio de Janeiro est mon choix pour la plage et l'élégance. Ses suites offrent une vue sur l'Atlantique dans une ambiance sereine.",
      }[language];
    }
    if (/(cancun|cancún|méxico|mexico|caribe|caribbean)/i.test(message)) {
      return {
        PT: "A Casa Mar Azul, em Cancún, é ideal para um refúgio tropical. Procure a Suíte Atlântico para aproveitar ao máximo o mar.",
        EN: "Casa Mar Azul in Cancún is ideal for a tropical escape. Choose the Atlantic Suite to make the most of the sea.",
        ES: "Casa Mar Azul en Cancún es ideal para una escapada tropical. Elige la Suite Atlántico para disfrutar plenamente del mar.",
        FR: "Casa Mar Azul à Cancún est idéale pour une escapade tropicale. Choisissez la Suite Atlantique pour profiter pleinement de la mer.",
      }[language];
    }
    if (/(paris|parisiense|frança|france|francia)/i.test(message)) {
      return {
        PT: "A Maison Lumière, em Paris, é perfeita para arte, gastronomia e passeios históricos. Posso ajudar a encontrar a estadia ideal.",
        EN: "Maison Lumière in Paris is perfect for art, dining and historic walks. I can help you find the ideal stay.",
        ES: "Maison Lumière en París es perfecta para el arte, la gastronomía y paseos históricos. Puedo ayudarte a encontrar la estancia ideal.",
        FR: "Maison Lumière à Paris est parfaite pour l'art, la gastronomie et les promenades historiques. Je peux vous aider à trouver votre séjour.",
      }[language];
    }
    if (/(reserv|book|booking|reservar|reservación|reserva)/i.test(message)) {
      return {
        PT: "Você pode reservar diretamente em “Buscar estadias”. Escolha destino e datas; depois, selecione a suíte e o pagamento demonstrativo.",
        EN: "You can book directly through “Find a stay”. Choose a destination and dates, then select a suite and the demo payment method.",
        ES: "Puedes reservar directamente en “Buscar estancias”. Elige destino y fechas, y luego selecciona la suite y el pago demostrativo.",
        FR: "Vous pouvez réserver via « Trouver un séjour ». Choisissez une destination et les dates, puis une suite et le mode de paiement démonstratif.",
      }[language];
    }
    if (/(preço|preco|price|precio|cost|tarifa|rate)/i.test(message)) {
      return {
        PT: "Os valores começam em aproximadamente US$ 420 por noite em Cancún, US$ 580 no Rio e US$ 690 em Paris. A moeda é ajustada no seletor do cabeçalho.",
        EN: "Rates start at approximately US$420 per night in Cancún, US$580 in Rio and US$690 in Paris. Currency can be changed in the header.",
        ES: "Las tarifas comienzan en aproximadamente US$420 por noche en Cancún, US$580 en Río y US$690 en París. Puedes cambiar la moneda en la cabecera.",
        FR: "Les tarifs commencent autour de 420 $US par nuit à Cancún, 580 $US à Rio et 690 $US à Paris. Vous pouvez changer la devise dans l'en-tête.",
      }[language];
    }
    if (/(onde|where|dónde|donde|voy|ir)/i.test(message)) {
      return {
        PT: "Para praia: Casa Mar Azul em Cancún. Para cidade e cultura: Maison Lumière em Paris. Para uma escapada brasileira elegante: Alvora Palace no Rio.",
        EN: "For the beach: Casa Mar Azul in Cancún. For city and culture: Maison Lumière in Paris. For an elegant Brazilian escape: Alvora Palace in Rio.",
        ES: "Para playa: Casa Mar Azul en Cancún. Para ciudad y cultura: Maison Lumière en París. Para una escapada brasileña elegante: Alvora Palace en Río.",
        FR: "Pour la plage : Casa Mar Azul à Cancún. Pour la ville et la culture : Maison Lumière à Paris. Pour une escapade brésilienne élégante : Alvora Palace à Rio.",
      }[language];
    }
    return {
      PT: `Posso recomendar ${hotels.map((hotel) => hotel.name).join(", ")}. Qual ambiente combina mais com você: praia, cidade, gastronomia ou descanso?`,
      EN: `I can recommend ${hotels.map((hotel) => hotel.name).join(", ")}. Which atmosphere suits you best: beach, city, dining or relaxation?`,
      ES: `Puedo recomendar ${hotels.map((hotel) => hotel.name).join(", ")}. ¿Qué ambiente prefieres: playa, ciudad, gastronomía o descanso?`,
      FR: `Je peux vous recommander ${hotels.map((hotel) => hotel.name).join(", ")}. Quel univers vous correspond : plage, ville, gastronomie ou détente ?`,
    }[language];
  }

  function sendMessage(value = input) {
    const message = value.trim();
    if (!message || typing) return;
    setMessages((current) => [...current, { role: "user", text: message }]);
    setInput("");
    setTyping(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setTyping(false);
      setMessages((current) => [...current, { role: "assistant", text: getReply(message) }]);
    }, 650);
  }

  function handleSubmit(event) {
    event.preventDefault();
    sendMessage();
  }

  return (
    <div className={`ai-concierge ${open ? "ai-concierge--open" : ""}`}>
      {open && (
        <section className="ai-concierge__panel" role="dialog" aria-label={text.label} aria-modal="false">
          <header className="ai-concierge__header">
            <div className="ai-concierge__avatar"><Sparkles size={17} /></div>
            <div>
              <strong>{text.title}</strong>
              <span><i />{text.status}</span>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label={text.close}>
              <X size={18} />
            </button>
          </header>
          <div className="ai-concierge__messages" ref={logRef} aria-live="polite">
            {messages.map((message, index) => (
              <div className={`ai-message ai-message--${message.role}`} key={`${message.role}-${index}`}>
                {message.role === "assistant" && <span className="ai-message__avatar"><Bot size={14} /></span>}
                <p>{message.text}</p>
              </div>
            ))}
            {typing && (
              <div className="ai-message ai-message--assistant">
                <span className="ai-message__avatar"><Bot size={14} /></span>
                <p className="ai-typing" aria-label="Digitando"><i /><i /><i /></p>
              </div>
            )}
          </div>
          {messages.length === 1 && (
            <div className="ai-concierge__prompts">
              {text.prompts.map((prompt) => (
                <button type="button" key={prompt} onClick={() => sendMessage(prompt)}>{prompt}</button>
              ))}
            </div>
          )}
          <form className="ai-concierge__form" onSubmit={handleSubmit}>
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={text.placeholder}
              aria-label={text.placeholder}
            />
            <button type="submit" aria-label={text.send} disabled={!input.trim() || typing}>
              <Send size={16} />
            </button>
          </form>
        </section>
      )}
      <button
        className="ai-concierge__toggle"
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label={open ? text.close : text.open}
        aria-expanded={open}
      >
        {open ? <X size={21} /> : <Sparkles size={21} />}
        {!open && <span>{text.label}</span>}
      </button>
    </div>
  );
}
