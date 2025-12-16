import { useState } from "react";
import type { CreateBook } from "../../types/book";
import { createBook } from "../../api/BooksApi";

type Props = {
  onCreated?: () => void; // parent can refresh list after add
};

export default function AddBookSection({ onCreated }: Props) {
  const [form, setForm] = useState<CreateBook>({
    title: "",
    author: "",
    description: "",
    isbn: "",
    publishedDate: null,
    availableCopies: null,
  });

  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState(false);

  function update<K extends keyof CreateBook>(key: K, value: CreateBook[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    // simple frontend validation
    if (!form.title.trim()) return setError("Title is required");
    if (!form.author.trim()) return setError("Author is required");

    try {
      setLoading(true);
      await createBook({
        ...form,
        title: form.title.trim(),
        author: form.author.trim(),
      });
      setForm({ title: "", author: "", description: "", isbn: "", publishedDate: null, availableCopies: null });
      onCreated?.();
    } catch (err: any) {
      setError(err.message ?? "Failed to create book");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section>
      <h2>Add Book</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={onSubmit}>
        <div>
          <label>Title</label>
          <input value={form.title} onChange={(e) => update("title", e.target.value)} />
        </div>

        <div>
          <label>Author</label>
          <input value={form.author} onChange={(e) => update("author", e.target.value)} />
        </div>

        <div>
          <label>Description</label>
          <textarea value={form.description ?? ""} onChange={(e) => update("description", e.target.value)} />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Add"}
        </button>
      </form>
    </section>
  );
}
