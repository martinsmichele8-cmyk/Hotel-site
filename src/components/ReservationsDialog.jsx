const messages = {
  PT: {
    title: "Minhas Reservas",
    description: "Ainda não há reservas salvas nesta conta. As reservas do site são demonstrativas e não ficam armazenadas.",
    close: "Fechar",
  },
  EN: {
    title: "My Reservations",
    description: "There are no saved reservations for this account yet. Bookings on this site are a demo and are not stored.",
    close: "Close",
  },
  ES: {
    title: "Mis Reservas",
    description: "Aún no hay reservas guardadas en esta cuenta. Las reservas del sitio son una demostración y no se almacenan.",
    close: "Cerrar",
  },
  FR: {
    title: "Mes réservations",
    description: "Aucune réservation n'est encore enregistrée sur ce compte. Les réservations du site sont une démonstration et ne sont pas conservées.",
    close: "Fermer",
  },
};

export default function ReservationsDialog({ language, onClose }) {
  const t = messages[language] || messages.PT;

  return (
    <div className="dialog-backdrop auth-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="auth-dialog" role="dialog" aria-modal="true" aria-labelledby="reservations-title">
        <button className="dialog-close" type="button" onClick={onClose} aria-label={t.close}>
          <span aria-hidden="true">×</span>
        </button>
        <span className="eyebrow">ALVORA COLLECTION</span>
        <h2 id="reservations-title">{t.title}</h2>
        <p>{t.description}</p>
      </section>
    </div>
  );
}
