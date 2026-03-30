'use client';

import { useState, useEffect } from 'react';
import { NewsArticle, Category } from '@/types';
import { FaPlus, FaEdit, FaTrash, FaImage } from 'react-icons/fa';
import { storage } from '@/lib/firebase';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

export default function ArticleManager() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    content: '',
    category: 'technology' as Category,
    isSensitive: false,
    district: '',
    imageFile: null as File | null
  });

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    const token = localStorage.getItem('admin_token');
    const res = await fetch('/api/admin/articles', {
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    setArticles(data.articles || []);
  };

  const handleImageUpload = async (file: File): Promise<string> => {
    const storageRef = ref(storage, `articles/${Date.now()}_${file.name}`);
    await uploadBytes(storageRef, file);
    return await getDownloadURL(storageRef);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      let imageUrl = '';
      if (formData.imageFile) {
        imageUrl = await handleImageUpload(formData.imageFile);
      }

      const token = localStorage.getItem('admin_token');
      const url = editingId ? `/api/admin/articles/${editingId}` : '/api/admin/articles';
      const method = editingId ? 'PUT' : 'POST';

      await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          ...formData,
          imageUrl,
          imageFile: undefined
        })
      });

      resetForm();
      fetchArticles();
    } catch (err) {
      console.error('Failed to save article:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this article?')) return;

    const token = localStorage.getItem('admin_token');
    await fetch(`/api/admin/articles/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    });
    fetchArticles();
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      content: '',
      category: 'technology',
      isSensitive: false,
      district: '',
      imageFile: null
    });
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Manage Articles</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-primary text-white px-4 py-2 rounded-card flex items-center"
        >
          <FaPlus className="mr-2" />
          Add Article
        </button>
      </div>

      {showForm && (
        <div className="bg-white dark:bg-dark-card rounded-card shadow-card p-6 mb-6">
          <form onSubmit={handleSubmit}>
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium mb-2">Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2 border rounded-card dark:bg-dark-bg"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value as Category })}
                  className="w-full px-4 py-2 border rounded-card dark:bg-dark-bg"
                >
                  <option value="technology">Technology</option>
                  <option value="sports">Sports</option>
                  <option value="politics">Politics</option>
                  <option value="education">Education</option>
                  <option value="awards">Awards</option>
                  <option value="business">Business</option>
                </select>
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2 border rounded-card dark:bg-dark-bg"
                rows={2}
                required
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Content</label>
              <textarea
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                className="w-full px-4 py-2 border rounded-card dark:bg-dark-bg"
                rows={6}
                required
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium mb-2">Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setFormData({ ...formData, imageFile: e.target.files?.[0] || null })}
                  className="w-full px-4 py-2 border rounded-card dark:bg-dark-bg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">District (Optional)</label>
                <input
                  type="text"
                  value={formData.district}
                  onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                  className="w-full px-4 py-2 border rounded-card dark:bg-dark-bg"
                  placeholder="e.g., Chennai"
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.isSensitive}
                  onChange={(e) => setFormData({ ...formData, isSensitive: e.target.checked })}
                  className="mr-2"
                />
                <span className="text-sm">Mark as sensitive content</span>
              </label>
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                disabled={loading}
                className="bg-primary text-white px-6 py-2 rounded-card disabled:bg-gray-300"
              >
                {loading ? 'Saving...' : editingId ? 'Update' : 'Create'}
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="bg-gray-300 dark:bg-gray-700 px-6 py-2 rounded-card"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {articles.map(article => (
          <div key={article.id} className="bg-white dark:bg-dark-card rounded-card shadow-card p-4">
            <h3 className="font-bold mb-2 line-clamp-2">{article.title}</h3>
            <p className="text-sm text-gray-500 mb-3 line-clamp-2">{article.description}</p>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setEditingId(article.id);
                  setFormData({
                    title: article.title,
                    description: article.description,
                    content: article.content,
                    category: article.category,
                    isSensitive: article.isSensitive,
                    district: article.district || '',
                    imageFile: null
                  });
                  setShowForm(true);
                }}
                className="text-primary hover:text-primary/80"
              >
                <FaEdit />
              </button>
              <button
                onClick={() => handleDelete(article.id)}
                className="text-red-500 hover:text-red-600"
              >
                <FaTrash />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
