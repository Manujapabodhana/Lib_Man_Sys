import { useEffect, useState } from "react";
import type { Book } from "../../types/book";
import { deleteBook, getBooks, updateBook } from "../../api/BooksApi";

export default function BooksSection() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");

  // Simple edit state (inline edit)
  const [editingId, setEditingId] = useState<number | null>(null);
  const [draft, setDraft] = useState<Partial<Book>>({});

  async function refresh() {
    setError("");
    try {
      setLoading(true);
      const data = await getBooks();
      setBooks(data);
    } catch (err: any) {
      setError(err.message ?? "Failed to load books");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  function startEdit(book: Book) {
    setEditingId(book.id);
    setDraft({ ...book });
  }

  function cancelEdit() {
    setEditingId(null);
    setDraft({});
  }

  async function saveEdit() {
    if (editingId == null) return;
    const b = draft as Book;

    if (!b.title?.trim()) return setError("Title is required");
    if (!b.author?.trim()) return setError("Author is required");

    try {
      setError("");
      await updateBook(editingId, {
        ...b,
        title: b.title.trim(),
        author: b.author.trim(),
      });
      cancelEdit();
      await refresh();
    } catch (err: any) {
      setError(err.message ?? "Failed to update");
    }
  }

  async function onDelete(id: number) {
    if (!confirm("Delete this book?")) return;
    try {
      setError("");
      await deleteBook(id);
      await refresh();
    } catch (err: any) {
      setError(err.message ?? "Failed to delete");
    }
  }

  if (loading) return <p>Loading books...</p>;

  return (
    <section>
      <h2>Books</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Description</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {books.map((b) => {
            const isEditing = editingId === b.id;

            return (
              <tr key={b.id}>
                <td>
                  {isEditing ? (
                    <input
                      value={(draft.title as string) ?? ""}
                      onChange={(e) => setDraft((p) => ({ ...p, title: e.target.value }))}
                    />
                  ) : (
                    b.title
                  )}
                </td>

                <td>
                  {isEditing ? (
                    <input
                      value={(draft.author as string) ?? ""}
                      onChange={(e) => setDraft((p) => ({ ...p, author: e.target.value }))}
                    />
                  ) : (
                    b.author
                  )}
                </td>

                <td>
                  {isEditing ? (
                    <input
                      value={(draft.description as string) ?? ""}
                      onChange={(e) => setDraft((p) => ({ ...p, description: e.target.value }))}
                    />
                  ) : (
                    b.description ?? ""
                  )}
                </td>

                <td>
                  {isEditing ? (
                    <>
                      <button onClick={saveEdit}>Save</button>
                      <button onClick={cancelEdit}>Cancel</button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => startEdit(b)}>Edit</button>
                      <button onClick={() => onDelete(b.id)}>Delete</button>
                    </>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <button onClick={refresh}>Refresh</button>
    </section>
  );
}
