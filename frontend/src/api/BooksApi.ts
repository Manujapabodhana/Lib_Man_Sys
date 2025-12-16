import { API_BASE_URL } from "../types/api";
import type { Book, CreateBook } from "../types/book";

export async function getBooks(): Promise<Book[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/Books`);
    if (!res.ok) {
      const text = await res.text();
      throw new Error(text || `Request failed: ${res.status}`);
    }
    return res.json();
  } catch (error: any) {
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error(`Failed to connect to backend at ${API_BASE_URL}. Make sure the backend is running.`);
    }
    throw new Error(error.message || "Failed to fetch books");
  }
}

export async function createBook(payload: CreateBook): Promise<Book> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/Books`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(text || `Request failed: ${res.status}`);
    }
    return res.json();
  } catch (error: any) {
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error(`Failed to connect to backend at ${API_BASE_URL}. Make sure the backend is running.`);
    }
    throw new Error(error.message || "Failed to create book");
  }
}

export async function updateBook(id: number, payload: Book): Promise<void> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/Books/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(text || `Request failed: ${res.status}`);
    }
  } catch (error: any) {
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error(`Failed to connect to backend at ${API_BASE_URL}. Make sure the backend is running.`);
    }
    throw new Error(error.message || "Failed to update book");
  }
}

export async function deleteBook(id: number): Promise<void> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/Books/${id}`, { method: "DELETE" });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(text || `Request failed: ${res.status}`);
    }
  } catch (error: any) {
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error(`Failed to connect to backend at ${API_BASE_URL}. Make sure the backend is running.`);
    }
    throw new Error(error.message || "Failed to delete book");
  }
}
