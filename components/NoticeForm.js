import { useState } from "react";

export default function NoticeForm({
  initialData,
  onSubmit,
}) {

  const [form, setForm] = useState(
    initialData || {
      title: "",
      body: "",
      category: "General",
      priority: "Normal",
      publishDate: "",
      image: "",
    }
  );

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(form);
      }}
      className="bg-white p-6 rounded-lg shadow"
    >

      <input
        className="border w-full p-3 rounded mb-4"
        placeholder="Title"
        name="title"
        value={form.title}
        onChange={handleChange}
      />

      <textarea
        className="border w-full p-3 rounded mb-4"
        rows={5}
        placeholder="Body"
        name="body"
        value={form.body}
        onChange={handleChange}
      />

      <select
        className="border w-full p-3 rounded mb-4"
        name="category"
        value={form.category}
        onChange={handleChange}
      >
        <option>Exam</option>
        <option>Event</option>
        <option>General</option>
      </select>

      <select
        className="border w-full p-3 rounded mb-4"
        name="priority"
        value={form.priority}
        onChange={handleChange}
      >
        <option>Normal</option>
        <option>Urgent</option>
      </select>

      <input
        type="date"
        className="border w-full p-3 rounded mb-4"
        name="publishDate"
        value={form.publishDate?.substring(0,10)}
        onChange={handleChange}
      />

      <input
        className="border w-full p-3 rounded mb-4"
        placeholder="Image URL (optional)"
        name="image"
        value={form.image || ""}
        onChange={handleChange}
      />

      <button
        className="bg-blue-600 text-white px-6 py-3 rounded"
      >
        Save Notice
      </button>

    </form>
  );
}