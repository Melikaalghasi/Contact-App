export default function ContactItem({ contact, onDelete, onEdit }) {
  return (
    <div className="contact-item">
      <div className="info">
        <h4>{contact.firstName} {contact.lastName}</h4>
        <span>{contact.email}</span>
        <span>{contact.phone}</span>
      </div>

      <div className="actions">
        <button onClick={() => onEdit(contact)}>✏️</button>
        <button onClick={() => onDelete(contact.id)}>🗑</button>
      </div>
    </div>
  );
}