import "../styles/list.css";

export default function ContactList({ contacts, onDelete, onEdit }) {
  if (!contacts.length) return <p className="empty">!هیچ مخاطبی یافت نشد</p>;

  return (
    <div className="contact-list">
      {contacts.map(contact => (
        <div key={contact.id} className="contact-card">
          <div className="card-info">
            <p><span className="label">نام:</span> <span className="value">{contact.firstName}</span></p>
            <p><span className="label">نام خانوادگی:</span> <span className="value">{contact.lastName}</span></p>
            <p><span className="label">ایمیل:</span> <span className="value">{contact.email}</span></p>
            <p><span className="label">شماره:</span> <span className="value">{contact.phone}</span></p>
          </div>
          <div className="card-actions">
            <button onClick={() => onEdit(contact)}>ویرایش</button>
            <button onClick={() => onDelete(contact.id)} className="delete-btn">حذف</button>
          </div>
        </div>
      ))}
    </div>
  );
}