import { useState } from "react";
import ContactList from "./components/ContactList";
import ContactForm from "./components/ContactForm";
import "./styles/app.css";

export default function App() {
  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState({ open: false, action: null, data: null });
  const [editingContact, setEditingContact] = useState(null);
  const [pendingEdit, setPendingEdit] = useState(null); 


  const handleAdd = (contact) => {
    setContacts(prev => [...prev, contact]);
  };


  const requestEditConfirm = (updatedContact) => {
    setPendingEdit(updatedContact);
    setModal({ open: true, action: "edit", data: null });
  };


  const confirmAction = () => {
    if (modal.action === "delete") {
      setContacts(prev => prev.filter(c => c.id !== modal.data));
    } 
    else if (modal.action === "deleteAll") {
      setContacts([]);
    } 
    else if (modal.action === "edit" && pendingEdit) {
      setContacts(prev =>
        prev.map(c => (c.id === pendingEdit.id ? pendingEdit : c))
      );
      setEditingContact(null);
      setPendingEdit(null);
    }

    closeModal();
  };


  const closeModal = () => {
    setModal({ open: false, action: null, data: null });
  };

 
  const openDeleteModal = (id) => {
    setModal({ open: true, action: "delete", data: id });
  };

 
  const openDeleteAllModal = () => {
    setModal({ open: true, action: "deleteAll", data: null });
  };


  const filteredContacts = contacts.filter(c =>
    `${c.firstName} ${c.lastName} ${c.email} ${c.phone}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <h1> Contact App | Built with React</h1>
       <h6>Developing By Melika Alghasi</h6>

    

      
      <div className="top-controls">
        <input 
          type="text" 
          placeholder="جستجو..." 
          value={search} 
          onChange={e => setSearch(e.target.value)} 
        />
        <button onClick={openDeleteAllModal} className="delete-all-btn">
          حذف همه
        </button>
      </div>

    
      <ContactForm 
        onAdd={handleAdd} 
        onEdit={requestEditConfirm} 
        editingContact={editingContact} 
      />

    
      <ContactList 
        contacts={filteredContacts} 
        onDelete={openDeleteModal} 
        onEdit={(contact) => setEditingContact(contact)} 
      />

      {modal.open && (
        <div className="modal-overlay">
          <div className="modal">
            <p>
              {modal.action === "delete" && "آیا مطمئن هستید که این مخاطب حذف شود؟"}
              {modal.action === "deleteAll" && "آیا مطمئن هستید که همه مخاطبین حذف شوند؟"}
              {modal.action === "edit" && "آیا می‌خواهید تغییرات اعمال شود؟"}
            </p>
            <div className="modal-buttons">
              <button onClick={confirmAction}>تایید</button>
              <button onClick={closeModal} className="cancel-btn">انصراف</button>
            </div>
          </div>
        </div>
      )}
      
    </div>
  );
       
}