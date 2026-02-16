import { useState, useEffect } from "react";
import "../styles/form.css"

export default function ContactForm({ onAdd, onEdit, editingContact }) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    if (editingContact) {
      setForm(editingContact);
    }
  }, [editingContact]);


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.firstName || !form.lastName || !form.email || !form.phone) {
      alert("لطفاً همه فیلدها را پر کنید.");
      return;
    }

    if (editingContact) {

      onEdit({ ...form });
    } else {
      onAdd({ ...form, id: Date.now() });
    }

    setForm({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
    });
  };

  return (
    <form onSubmit={handleSubmit} className="contact-form">
      <input
        name="firstName"
        placeholder="نام"
        value={form.firstName}
        onChange={handleChange}
      />
      <input
        name="lastName"
        placeholder="نام خانوادگی"
        value={form.lastName}
        onChange={handleChange}
      />
      <input
        name="email"
        placeholder="ایمیل"
        value={form.email}
        onChange={handleChange}
      />
      <input
        name="phone"
        placeholder="شماره تماس"
        value={form.phone}
        onChange={handleChange}
      />
      <button type="submit">{editingContact ? "ویرایش" : "افزودن"}</button>
    </form>
  );
}