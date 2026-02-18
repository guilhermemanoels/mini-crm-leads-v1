export default function LeadCard({ lead, onDelete, onEdit }) {
  return (
    <div className="leadCard">
      <div className="leadMain">
        <strong className="leadName">{lead.nome}</strong>
        <div className="leadEmail">{lead.email}</div>
      </div>

      <div className="leadFooter">
        <span className={`badge badge-${String(lead.status).replace(/\s+/g, "-")}`}>
          {lead.status}
        </span>

        <div className="leadActions">
          <button type="button" className="btnGhost" onClick={onEdit}>
            Editar
          </button>

          <button type="button" className="btnGhost" onClick={onDelete}>
            Excluir
          </button>
        </div>
      </div>
    </div>
  );
}