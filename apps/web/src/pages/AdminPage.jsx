import React, { useEffect, useState, useRef } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import pb from '@/lib/pocketbaseClient';
import { API_SERVER_URL } from '@/lib/apiServerClient';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { GalleryLanguageSwitcher } from '@/components/LanguageSwitcher.jsx';
import { galleryPhotoUrl } from '@/lib/galleryPhoto.js';

export default function AdminPage() {
  const { user, logout } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [galleries, setGalleries] = useState([]);
  const [creating, setCreating] = useState(false);
  const [clientName, setClientName] = useState('');
  const [description, setDescription] = useState('');
  const [saving, setSaving] = useState(false);
  const [selectedGallery, setSelectedGallery] = useState(null);
  const [photos, setPhotos] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({ done: 0, total: 0 });
  const [introDraft, setIntroDraft] = useState({ welcome_message: '', event_date: '', show_intro: true });
  const [savingIntro, setSavingIntro] = useState(false);
  const fileRef = useRef();

  const loadGalleries = async () => {
    const list = await pb.collection('galleries').getFullList({ sort: '-created' });
    setGalleries(list);
  };

  useEffect(() => { loadGalleries(); }, []);

  useEffect(() => {
    if (!selectedGallery) { setPhotos([]); return; }
    setIntroDraft({
      welcome_message: selectedGallery.welcome_message || '',
      event_date: selectedGallery.event_date ? selectedGallery.event_date.split(' ')[0] : '',
      show_intro: selectedGallery.show_intro !== false,
    });
    pb.collection('gallery_photos')
      .getFullList({ filter: `gallery = "${selectedGallery.id}"`, sort: '-created' })
      .then(setPhotos);
  }, [selectedGallery]);

  const createGallery = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const g = await pb.collection('galleries').create({
        client_name: clientName,
        description,
        owner: user.id,
      });
      setGalleries(prev => [g, ...prev]);
      setClientName('');
      setDescription('');
      setCreating(false);
      setSelectedGallery(g);
    } finally {
      setSaving(false);
    }
  };

  const uploadPhotos = async (files) => {
    if (!selectedGallery || !files.length) return;
    setUploading(true);
    setUploadProgress({ done: 0, total: files.length });
    const token = pb.authStore.token;
    try {
      for (let i = 0; i < files.length; i++) {
        const fd = new FormData();
        fd.append('gallery', selectedGallery.id);
        fd.append('photo', files[i]);
        const res = await fetch(`${API_SERVER_URL}/gallery/photos`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
          body: fd,
        });
        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          throw new Error(err.error || `Upload failed (${res.status})`);
        }
        const { id } = await res.json();
        // Fetch the created record to get full URLs
        const rec = await pb.collection('gallery_photos').getOne(id);
        setPhotos(prev => [rec, ...prev]);
        setUploadProgress(prev => ({ ...prev, done: i + 1 }));
      }
    } finally {
      setUploading(false);
      setUploadProgress({ done: 0, total: 0 });
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const deletePhoto = async (id) => {
    await pb.collection('gallery_photos').delete(id);
    setPhotos(prev => prev.filter(p => p.id !== id));
  };

  const deleteGallery = async (id) => {
    if (!confirm(t('admin.deleteConfirm'))) return;
    await pb.collection('galleries').delete(id);
    setGalleries(prev => prev.filter(g => g.id !== id));
    if (selectedGallery?.id === id) setSelectedGallery(null);
  };

  const galleryUrl = (id) => `${window.location.origin}/gallery/${id}`;

  const copyLink = (id) => {
    navigator.clipboard.writeText(galleryUrl(id));
  };

  const saveIntro = async () => {
    if (!selectedGallery) return;
    setSavingIntro(true);
    try {
      const updated = await pb.collection('galleries').update(selectedGallery.id, {
        welcome_message: introDraft.welcome_message,
        event_date: introDraft.event_date || '',
        show_intro: introDraft.show_intro,
      });
      setSelectedGallery(updated);
      setGalleries(prev => prev.map(g => g.id === updated.id ? updated : g));
    } finally {
      setSavingIntro(false);
    }
  };

  const setCoverPhoto = async (photoId) => {
    if (!selectedGallery) return;
    const updated = await pb.collection('galleries').update(selectedGallery.id, {
      cover: photoId,
    });
    setSelectedGallery(updated);
    setGalleries(prev => prev.map(g => g.id === updated.id ? updated : g));
  };

  const previewIntro = () => {
    if (!selectedGallery) return;
    window.open(`${galleryUrl(selectedGallery.id)}?intro=1`, '_blank', 'noopener');
  };

  return (
    <>
      <Helmet>
        <title>{t('admin.title')}</title>
        <meta name="description" content={t('admin.description')} />
      </Helmet>
      <div className="min-h-screen bg-[#0A0A0A] text-[#EDE6DA]">
        <div className="border-b border-[#2A2620] px-6 py-4 flex items-center justify-between">
          <div>
            <p className="font-mono text-xs tracking-widest text-[#EDE6DA]/40 uppercase">Gabriel Oliveira</p>
            <h1 className="font-['Instrument_Serif'] text-xl mt-0.5">{t('admin.clientGalleries')}</h1>
          </div>
          <div className="flex items-center gap-4">
            <GalleryLanguageSwitcher />
            <a href="/" className="font-mono text-xs text-[#EDE6DA]/40 hover:text-[#EDE6DA]/70 transition-colors">{t('admin.site')}</a>
            <button onClick={() => { logout(); navigate('/login'); }} className="font-mono text-xs text-[#EDE6DA]/40 hover:text-[#EDE6DA]/70 transition-colors">{t('admin.signOut')}</button>
          </div>
        </div>

        <div className="flex h-[calc(100vh-61px)]">
          {/* Sidebar — galleries list */}
          <div className="w-72 border-r border-[#2A2620] flex flex-col">
            <div className="p-4 border-b border-[#2A2620]">
              <button
                onClick={() => setCreating(true)}
                className="w-full border border-[#EDE6DA]/20 font-mono text-xs tracking-widest uppercase py-2 hover:bg-[#EDE6DA]/5 transition-colors"
              >
                {t('admin.newGallery')}
              </button>
            </div>

            {creating && (
              <form onSubmit={createGallery} className="p-4 border-b border-[#2A2620] space-y-3">
                <input
                  autoFocus
                  placeholder={t('admin.clientName')}
                  value={clientName}
                  onChange={e => setClientName(e.target.value)}
                  required
                  className="w-full bg-transparent border border-[#2A2620] text-[#EDE6DA] px-3 py-2 font-mono text-xs focus:outline-none focus:border-[#EDE6DA]/40 placeholder:text-[#EDE6DA]/30"
                />
                <input
                  placeholder={t('admin.descriptionOptional')}
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  className="w-full bg-transparent border border-[#2A2620] text-[#EDE6DA] px-3 py-2 font-mono text-xs focus:outline-none focus:border-[#EDE6DA]/40 placeholder:text-[#EDE6DA]/30"
                />
                <div className="flex gap-2">
                  <button type="submit" disabled={saving} className="flex-1 border border-[#EDE6DA]/30 font-mono text-xs uppercase py-1.5 hover:bg-[#EDE6DA]/5 disabled:opacity-40">
                    {saving ? t('common.creating') : t('common.create')}
                  </button>
                  <button type="button" onClick={() => setCreating(false)} className="flex-1 border border-[#2A2620] font-mono text-xs uppercase py-1.5 hover:bg-[#EDE6DA]/5">
                    {t('common.cancel')}
                  </button>
                </div>
              </form>
            )}

            <div className="flex-1 overflow-y-auto">
              {galleries.length === 0 && (
                <p className="font-mono text-xs text-[#EDE6DA]/30 p-4">{t('admin.noGalleries')}</p>
              )}
              {galleries.map(g => (
                <div
                  key={g.id}
                  onClick={() => setSelectedGallery(g)}
                  className={`p-4 cursor-pointer border-b border-[#2A2620] hover:bg-[#EDE6DA]/3 transition-colors ${selectedGallery?.id === g.id ? 'bg-[#EDE6DA]/5' : ''}`}
                >
                  <p className="font-['Instrument_Serif'] text-sm">{g.client_name}</p>
                  {g.description && <p className="font-mono text-xs text-[#EDE6DA]/40 mt-0.5 truncate">{g.description}</p>}
                  <p className="font-mono text-xs text-[#EDE6DA]/25 mt-1">{new Date(g.created).toLocaleDateString()}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Main — gallery detail */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {!selectedGallery ? (
              <div className="flex-1 flex items-center justify-center">
                <p className="font-mono text-xs text-[#EDE6DA]/30">{t('admin.selectGallery')}</p>
              </div>
            ) : (
              <>
                {/* Gallery header */}
                <div className="p-6 border-b border-[#2A2620] flex items-start justify-between">
                  <div>
                    <h2 className="font-['Instrument_Serif'] text-2xl">{selectedGallery.client_name}</h2>
                    {selectedGallery.description && <p className="font-mono text-xs text-[#EDE6DA]/50 mt-1">{selectedGallery.description}</p>}
                    <div className="mt-3 flex items-center gap-2">
                      <span className="font-mono text-xs text-[#EDE6DA]/30">{t('admin.clientLink')}</span>
                      <a
                        href={galleryUrl(selectedGallery.id)}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono text-xs text-[#EDE6DA]/50 hover:text-[#EDE6DA] underline underline-offset-2 break-all"
                      >
                        {galleryUrl(selectedGallery.id)}
                      </a>
                      <button
                        onClick={() => copyLink(selectedGallery.id)}
                        className="font-mono text-xs border border-[#2A2620] px-2 py-0.5 hover:bg-[#EDE6DA]/5 transition-colors whitespace-nowrap"
                      >
                        {t('common.copy')}
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => deleteGallery(selectedGallery.id)}
                    className="font-mono text-xs text-red-400/60 hover:text-red-400 transition-colors"
                  >
                    {t('admin.deleteGallery')}
                  </button>
                </div>

                <div className="px-6 py-5 border-b border-[#2A2620] space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-mono text-xs tracking-widest uppercase text-[#EDE6DA]/40">{t('admin.openingPage')}</p>
                      <p className="font-mono text-[10px] text-[#EDE6DA]/25 mt-1">{t('admin.openingPageHint')}</p>
                    </div>
                    <button
                      onClick={previewIntro}
                      className="font-mono text-xs border border-[#2A2620] px-3 py-1.5 hover:bg-[#EDE6DA]/5 transition-colors whitespace-nowrap"
                    >
                      {t('common.preview')}
                    </button>
                  </div>

                  <textarea
                    placeholder={t('admin.personalMessage')}
                    value={introDraft.welcome_message}
                    onChange={e => setIntroDraft(d => ({ ...d, welcome_message: e.target.value }))}
                    rows={3}
                    className="w-full bg-transparent border border-[#2A2620] text-[#EDE6DA] px-3 py-2 font-['Instrument_Serif'] text-sm focus:outline-none focus:border-[#EDE6DA]/40 placeholder:text-[#EDE6DA]/25 resize-none"
                  />

                  <div className="flex flex-wrap items-end gap-4">
                    <div>
                      <label className="block font-mono text-[10px] tracking-widest uppercase text-[#EDE6DA]/30 mb-1.5">{t('admin.eventDate')}</label>
                      <input
                        type="date"
                        value={introDraft.event_date}
                        onChange={e => setIntroDraft(d => ({ ...d, event_date: e.target.value }))}
                        className="bg-transparent border border-[#2A2620] text-[#EDE6DA] px-3 py-2 font-mono text-xs focus:outline-none focus:border-[#EDE6DA]/40"
                      />
                    </div>

                    <label className="flex items-center gap-2 font-mono text-xs text-[#EDE6DA]/50 cursor-pointer pb-2">
                      <input
                        type="checkbox"
                        checked={introDraft.show_intro}
                        onChange={e => setIntroDraft(d => ({ ...d, show_intro: e.target.checked }))}
                        className="accent-[#EDE6DA]"
                      />
                      {t('admin.showOpeningPage')}
                    </label>

                    <button
                      onClick={saveIntro}
                      disabled={savingIntro}
                      className="ml-auto border border-[#EDE6DA]/20 font-mono text-xs tracking-widest uppercase px-4 py-2 hover:bg-[#EDE6DA]/5 disabled:opacity-40 transition-colors"
                    >
                      {savingIntro ? t('common.saving') : t('common.save')}
                    </button>
                  </div>

                  {photos.length > 0 && (
                    <div>
                      <p className="font-mono text-[10px] tracking-widest uppercase text-[#EDE6DA]/30 mb-2">{t('admin.coverPhoto')}</p>
                      <div className="flex gap-2 overflow-x-auto pb-1">
                        {photos.map(p => (
                          <button
                            key={p.id}
                            onClick={() => setCoverPhoto(p.id)}
                            className={`relative shrink-0 w-16 h-16 border-2 transition-colors ${
                              selectedGallery.cover === p.id ? 'border-[#EDE6DA]/70' : 'border-transparent hover:border-[#EDE6DA]/30'
                            }`}
                          >
                            <img
                              src={galleryPhotoUrl(pb, p, { thumb: '100x100' })}
                              alt=""
                              className="w-full h-full object-cover"
                            />
                            {selectedGallery.cover === p.id && (
                              <span className="absolute bottom-0 inset-x-0 bg-black/70 font-mono text-[8px] text-[#EDE6DA]/80 text-center py-0.5 uppercase">{t('admin.cover')}</span>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Upload */}
                <div className="px-6 py-4 border-b border-[#2A2620] flex items-center gap-4">
                  <label className={`cursor-pointer border font-mono text-xs tracking-widest uppercase px-4 py-2 transition-colors ${uploading ? 'border-[#EDE6DA]/10 text-[#EDE6DA]/40 cursor-not-allowed' : 'border-[#EDE6DA]/20 hover:bg-[#EDE6DA]/5'}`}>
                    {uploading
                      ? t('admin.processing', { done: uploadProgress.done, total: uploadProgress.total })
                      : t('admin.uploadPhotos')}
                    <input
                      ref={fileRef}
                      type="file"
                      multiple
                      accept="image/*"
                      className="hidden"
                      onChange={e => uploadPhotos(Array.from(e.target.files))}
                      disabled={uploading}
                    />
                  </label>
                  <p className="font-mono text-xs text-[#EDE6DA]/30">{photos.length} {photos.length !== 1 ? t('common.photos') : t('common.photo')}</p>
                  {uploading && (
                    <p className="font-mono text-xs text-[#EDE6DA]/40">{t('admin.uploadHint')}</p>
                  )}
                </div>

                <div className="flex-1 overflow-y-auto p-6">
                  {photos.length === 0 ? (
                    <p className="font-mono text-xs text-[#EDE6DA]/30">{t('admin.noPhotos')}</p>
                  ) : (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                      {photos.map(p => (
                        <div key={p.id} className="group relative aspect-square bg-[#111]">
                          <img
                            src={galleryPhotoUrl(pb, p, { thumb: '400x400' })}
                            alt={p.caption || ''}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 flex flex-col items-end justify-start p-1.5 gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={() => deletePhoto(p.id)}
                              className="bg-black/70 text-red-400 font-mono text-xs px-1.5 py-0.5"
                            >
                              ×
                            </button>
                          </div>
                          {p.original && (
                            <div className="absolute bottom-1 left-1">
                              <span className="bg-black/60 text-[#EDE6DA]/60 font-mono text-[9px] px-1 py-0.5">ORIG</span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
