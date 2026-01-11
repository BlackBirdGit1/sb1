import { useState, useEffect } from 'react';
import { ArrowLeft, Home as HomeIcon, Plus, Edit2, Trash2, Save, X, Eye, EyeOff, Loader2, Image as ImageIcon } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface CaseStudy {
  id: string;
  title: string;
  description: string;
  before_image_url: string;
  after_image_url: string;
  service_type: string;
  location: string | null;
  published: boolean;
  display_order: number;
  created_at: string;
}

interface CaseStudyAdminProps {
  onBack: () => void;
  onHomeClick: () => void;
  onLogout: () => void;
}

export default function CaseStudyAdmin({ onBack, onHomeClick, onLogout }: CaseStudyAdminProps) {
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    before_image_url: '',
    after_image_url: '',
    service_type: 'Standard',
    location: '',
    published: false,
    display_order: 0,
  });

  useEffect(() => {
    fetchCaseStudies();
  }, []);

  const fetchCaseStudies = async () => {
    try {
      const { data, error } = await supabase
        .from('case_studies')
        .select('*')
        .order('display_order', { ascending: true })
        .order('created_at', { ascending: false });

      if (error) throw error;
      setCaseStudies(data || []);
    } catch (error) {
      console.error('Error fetching case studies:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      if (editingId) {
        const { error } = await supabase
          .from('case_studies')
          .update({
            title: formData.title,
            description: formData.description,
            before_image_url: formData.before_image_url,
            after_image_url: formData.after_image_url,
            service_type: formData.service_type,
            location: formData.location || null,
            published: formData.published,
            display_order: formData.display_order,
          })
          .eq('id', editingId);

        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('case_studies')
          .insert([{
            title: formData.title,
            description: formData.description,
            before_image_url: formData.before_image_url,
            after_image_url: formData.after_image_url,
            service_type: formData.service_type,
            location: formData.location || null,
            published: formData.published,
            display_order: formData.display_order,
          }]);

        if (error) throw error;
      }

      resetForm();
      fetchCaseStudies();
    } catch (error) {
      console.error('Error saving case study:', error);
      alert('Failed to save case study. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (study: CaseStudy) => {
    setFormData({
      title: study.title,
      description: study.description,
      before_image_url: study.before_image_url,
      after_image_url: study.after_image_url,
      service_type: study.service_type,
      location: study.location || '',
      published: study.published,
      display_order: study.display_order,
    });
    setEditingId(study.id);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this case study?')) return;

    try {
      const { error } = await supabase
        .from('case_studies')
        .delete()
        .eq('id', id);

      if (error) throw error;
      fetchCaseStudies();
    } catch (error) {
      console.error('Error deleting case study:', error);
      alert('Failed to delete case study. Please try again.');
    }
  };

  const togglePublished = async (id: string, currentStatus: boolean) => {
    try {
      const { error } = await supabase
        .from('case_studies')
        .update({ published: !currentStatus })
        .eq('id', id);

      if (error) throw error;
      fetchCaseStudies();
    } catch (error) {
      console.error('Error toggling published status:', error);
      alert('Failed to update status. Please try again.');
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      before_image_url: '',
      after_image_url: '',
      service_type: 'Standard',
      location: '',
      published: false,
      display_order: 0,
    });
    setEditingId(null);
    setShowForm(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="fixed left-0 right-0 top-0 bg-white z-40 border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex items-center justify-between h-20">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-gray-700 hover:text-emerald-600 font-semibold transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Back
            </button>
            <h1 className="text-xl font-bold text-gray-900">Case Studies Admin</h1>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={onHomeClick}
              className="flex items-center gap-2 text-gray-700 hover:text-emerald-600 font-semibold transition-colors"
            >
              <HomeIcon className="w-5 h-5" />
              Home
            </button>
            <button
              onClick={onLogout}
              className="text-red-600 hover:text-red-700 font-semibold transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-24 pt-32">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Manage Case Studies</h2>
            <p className="text-gray-600">Add, edit, and manage your before/after transformations</p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 bg-emerald-600 text-white px-6 py-3 rounded-xl hover:bg-emerald-700 transition-all font-semibold shadow-lg"
          >
            <Plus className="w-5 h-5" />
            Add Case Study
          </button>
        </div>

        {caseStudies.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-gray-200">
            <ImageIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">No Case Studies Yet</h3>
            <p className="text-gray-600 mb-6">Create your first case study to showcase your work</p>
            <button
              onClick={() => setShowForm(true)}
              className="inline-flex items-center gap-2 bg-emerald-600 text-white px-6 py-3 rounded-xl hover:bg-emerald-700 transition-all font-semibold"
            >
              <Plus className="w-5 h-5" />
              Create Case Study
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {caseStudies.map((study) => (
              <div key={study.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                <div className="grid grid-cols-2 h-48">
                  <img src={study.before_image_url} alt="Before" className="w-full h-full object-cover" />
                  <img src={study.after_image_url} alt="After" className="w-full h-full object-cover" />
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-semibold">
                      {study.service_type}
                    </span>
                    {study.published ? (
                      <span className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded text-xs font-semibold flex items-center gap-1">
                        <Eye className="w-3 h-3" />
                        Published
                      </span>
                    ) : (
                      <span className="px-2 py-1 bg-gray-100 text-gray-500 rounded text-xs font-semibold flex items-center gap-1">
                        <EyeOff className="w-3 h-3" />
                        Draft
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-gray-900 mb-1">{study.title}</h3>
                  <p className="text-sm text-gray-600 line-clamp-2 mb-3">{study.description}</p>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => togglePublished(study.id, study.published)}
                      className="flex-1 flex items-center justify-center gap-1 text-sm px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors font-medium text-gray-700"
                    >
                      {study.published ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      {study.published ? 'Hide' : 'Publish'}
                    </button>
                    <button
                      onClick={() => handleEdit(study)}
                      className="flex items-center justify-center gap-1 text-sm px-3 py-2 bg-blue-100 hover:bg-blue-200 rounded-lg transition-colors font-medium text-blue-700"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(study.id)}
                      className="flex items-center justify-center gap-1 text-sm px-3 py-2 bg-red-100 hover:bg-red-200 rounded-lg transition-colors font-medium text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-3xl w-full p-8 shadow-2xl my-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-900">
                {editingId ? 'Edit Case Study' : 'New Case Study'}
              </h3>
              <button onClick={resetForm} className="text-gray-400 hover:text-gray-600">
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Title *</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-emerald-500 focus:outline-none"
                  placeholder="e.g., Kitchen Deep Clean Transformation"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Description *</label>
                <textarea
                  required
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-emerald-500 focus:outline-none resize-none"
                  placeholder="Brief description of the work done..."
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Service Type *</label>
                  <select
                    required
                    value={formData.service_type}
                    onChange={(e) => setFormData({ ...formData, service_type: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-emerald-500 focus:outline-none"
                  >
                    <option value="Standard">Standard Clean</option>
                    <option value="Deep">Deep Clean</option>
                    <option value="Move-Out">Move-Out Clean</option>
                    <option value="Custom">Custom Clean</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Location</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-emerald-500 focus:outline-none"
                    placeholder="e.g., Kitchen, Bathroom"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Before Image URL *</label>
                <input
                  type="url"
                  required
                  value={formData.before_image_url}
                  onChange={(e) => setFormData({ ...formData, before_image_url: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-emerald-500 focus:outline-none"
                  placeholder="https://example.com/before.jpg"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">After Image URL *</label>
                <input
                  type="url"
                  required
                  value={formData.after_image_url}
                  onChange={(e) => setFormData({ ...formData, after_image_url: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-emerald-500 focus:outline-none"
                  placeholder="https://example.com/after.jpg"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Display Order</label>
                  <input
                    type="number"
                    value={formData.display_order}
                    onChange={(e) => setFormData({ ...formData, display_order: parseInt(e.target.value) || 0 })}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-emerald-500 focus:outline-none"
                    placeholder="0"
                  />
                  <p className="text-sm text-gray-500 mt-1">Lower numbers appear first</p>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Status</label>
                  <label className="flex items-center gap-3 px-4 py-3 border-2 border-gray-300 rounded-xl cursor-pointer hover:bg-gray-50">
                    <input
                      type="checkbox"
                      checked={formData.published}
                      onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
                      className="w-5 h-5 text-emerald-600 rounded focus:ring-emerald-500"
                    />
                    <span className="text-gray-700 font-medium">Publish immediately</span>
                  </label>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 flex items-center justify-center gap-2 bg-emerald-600 text-white px-6 py-3 rounded-xl hover:bg-emerald-700 transition-all font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="w-5 h-5" />
                      {editingId ? 'Update' : 'Create'} Case Study
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
