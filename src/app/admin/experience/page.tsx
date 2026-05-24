'use client';

import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, X, Save, Loader2 } from 'lucide-react';

type Experience = {
  id: number;
  company: string;
  role: string;
  location: string;
  period: string;
  current: boolean;
  description: string;
  stack: string[];
  highlights: string[];
  order: number;
};

const empty: Omit<Experience, 'id'> = {
  company: '', role: '', location: '', period: '', current: false,
  description: '', stack: [], highlights: [], order: 0,
};

export default function ExperienceAdmin() {
  const [items, setItems]         = useState<Experience[]>([]);
  const [loading, setLoading]     = useState(true);
  const [saving, setSaving]       = useState(false);
  const [showForm, setShowForm]   = useState(false);
  const [editing, setEditing]     = useState<Experience | null>(null);
  const [form, setForm]           = useState(empty);
  const [stackInput, setStackInput]       = useState('');
  const [highlightsInput, setHighlightsInput] = useState('');

  const fetchItems = async () => {
    const res = await fetch('/api/experience');
    setItems(await res.json());
    setLoading(false);
  };

  useEffect(() => { fetchItems(); }, []);

  const openAdd = () => {
    setEditing(null); setForm(empty); setStackInput(''); setHighlightsInput(''); setShowForm(true);
  };

  const openEdit = (e: Experience) => {
    setEditing(e);
    setForm({ company: e.company, role: e.role, location: e.location, period: e.period, current: e.current, description: e.description, stack: e.stack, highlights: e.highlights, order: e.order });
    setStackInput(e.stack.join(', '));
    setHighlightsInput(e.highlights.join('\n'));
    setShowForm(true);
  };

  const handleSave = async () => {
    setSaving(true);
    const payload = {
      ...form,
      stack:      stackInput.split(',').map(s => s.trim()).filter(Boolean),
      highlights: highlightsInput.split('\n').map(s => s.trim()).filter(Boolean),
    };
    const url    = editing ? `/api/experience/${editing.id}` : '/api/experience';
    const method = editing ? 'PUT' : 'POST';
    await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    await fetchItems();
    setShowForm(false);
    setSaving(false);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this experience?')) return;
    await fetch(`/api/experience/${id}`, { method: 'DELETE' });
    await fetchItems();
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-slate-100">Experience</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">{items.length} total</p>
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors">
          <Plus size={16} /> Add Experience
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><Loader2 className="animate-spin text-blue-600" size={28} /></div>
      ) : items.length === 0 ? (
        <div className="text-center py-20 text-slate-400">No experience yet — add your first job!</div>
      ) : (
        <div className="space-y-3">
          {items.map(e => (
            <div key={e.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-bold text-slate-900 dark:text-slate-100">{e.role}</h3>
                  {e.current && <span className="text-xs px-2 py-0.5 rounded-full bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400 font-medium">Current</span>}
                </div>
                <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">{e.company}</p>
                <p className="text-xs text-slate-400 mt-0.5">{e.location} · {e.period}</p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button onClick={() => openEdit(e)} className="p-2 rounded-xl text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"><Pencil size={16} /></button>
                <button onClick={() => handleDelete(e.id)} className="p-2 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"><Trash2 size={16} /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl w-full max-w-lg shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-800">
              <h2 className="font-bold text-slate-900 dark:text-slate-100">{editing ? 'Edit Experience' : 'Add Experience'}</h2>
              <button onClick={() => setShowForm(false)} className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"><X size={18} /></button>
            </div>
            <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              {[
                { label: 'Company',  key: 'company',  placeholder: 'Company name' },
                { label: 'Role',     key: 'role',     placeholder: 'Your job title' },
                { label: 'Location', key: 'location', placeholder: 'City, Country' },
                { label: 'Period',   key: 'period',   placeholder: 'Jan 2024 – Present' },
              ].map(({ label, key, placeholder }) => (
                <div key={key}>
                  <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5">{label}</label>
                  <input
                    value={form[key as keyof typeof form] as string}
                    onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                    placeholder={placeholder}
                    className="w-full px-3 py-2.5 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 text-slate-900 dark:text-slate-100"
                  />
                </div>
              ))}
              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5">Description</label>
                <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} rows={2} placeholder="What did you do here?" className="w-full px-3 py-2.5 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 text-slate-900 dark:text-slate-100 resize-none" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5">Tech Stack <span className="normal-case text-slate-400">(comma separated)</span></label>
                <input value={stackInput} onChange={e => setStackInput(e.target.value)} placeholder="React, Node.js, PostgreSQL" className="w-full px-3 py-2.5 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 text-slate-900 dark:text-slate-100" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5">Highlights <span className="normal-case text-slate-400">(one per line)</span></label>
                <textarea value={highlightsInput} onChange={e => setHighlightsInput(e.target.value)} rows={4} placeholder={"Built payment system\nReduced API response time by 30%"} className="w-full px-3 py-2.5 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 text-slate-900 dark:text-slate-100 resize-none" />
              </div>
              <div className="flex items-center gap-3">
                <input type="checkbox" id="current" checked={form.current} onChange={e => setForm(f => ({ ...f, current: e.target.checked }))} className="w-4 h-4 accent-blue-600" />
                <label htmlFor="current" className="text-sm text-slate-700 dark:text-slate-300">Currently working here</label>
              </div>
            </div>
            <div className="flex gap-3 p-6 border-t border-slate-200 dark:border-slate-800">
              <button onClick={() => setShowForm(false)} className="flex-1 px-4 py-2.5 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-sm font-medium rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">Cancel</button>
              <button onClick={handleSave} disabled={saving} className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors disabled:opacity-60">
                {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
                {saving ? 'Saving...' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
