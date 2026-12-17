import React, { useState, useEffect } from 'react';
import {
  Plus,
  Edit,
  Trash2,
  X,
  Image as ImageIcon,
  Upload,
  RotateCcw
} from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import { studioStore } from '../../data/store';

const HERO_IMAGE_PRESETS = [
  { label: 'House of Allay Villa', url: '/images/hero_villa.jpg' },
  { label: 'Fluted Glass Wardrobe', url: '/images/allay_gal3.jpg' },
  { label: 'Modern Kitchen Island', url: '/images/montique_gal2.jpg' },
  { label: 'Farm Bijou Country Home', url: '/images/bijou_cover.jpg' },
  { label: 'Allay Living Room', url: '/images/allay_cover.jpg' },
  { label: 'Walk-In Dressing Suite', url: '/images/montique_gal1.jpg' },
  { label: 'Built-In Kitchen & Millwork', url: '/images/azure_gal1.jpg' },
  { label: 'Studio Workspace Lounge', url: '/images/office_gal1.jpg' }
];

const LINK_PRESETS = [
  { label: 'Shop Page (/shop)', value: '/shop' },
  { label: 'Projects (/portfolio)', value: '/portfolio' },
  { label: 'Services (/services)', value: '/services' },
  { label: 'Contact / Book Call (/contact)', value: '/contact' },
  { label: 'The House of Allay (/portfolio/the-house-of-allay)', value: '/portfolio/the-house-of-allay' },
  { label: 'Farm Bijou (/portfolio/farm-bijou)', value: '/portfolio/farm-bijou' }
];

export default function AdminHeroPage() {
  const [slides, setSlides] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingSlide, setEditingSlide] = useState(null);
  const [formData, setFormData] = useState({
    eyebrow: '',
    title: '',
    subtitle: '',
    primaryText: 'Explore Shop',
    primaryLink: '/shop',
    secondaryText: 'Book Free Visit',
    secondaryLink: '/contact',
    image: '/images/hero_villa.jpg',
    alt: ''
  });

  useEffect(() => {
    const update = () => setSlides(studioStore.getHeroSlides());
    update();
    return studioStore.subscribe(update);
  }, []);

  const openNewModal = () => {
    setEditingSlide(null);
    setFormData({
      eyebrow: 'Featured',
      title: '',
      subtitle: '',
      primaryText: 'Explore Shop',
      primaryLink: '/shop',
      secondaryText: 'Book Free Visit',
      secondaryLink: '/contact',
      image: HERO_IMAGE_PRESETS[0].url,
      alt: ''
    });
    setModalOpen(true);
  };

  const openEditModal = (slide) => {
    setEditingSlide(slide);
    setFormData({
      eyebrow: slide.eyebrow || '',
      title: slide.title || '',
      subtitle: slide.subtitle || '',
      primaryText: slide.primaryText || 'Explore Shop',
      primaryLink: slide.primaryLink || '/shop',
      secondaryText: slide.secondaryText || 'Book Free Visit',
      secondaryLink: slide.secondaryLink || '/contact',
      image: slide.image || HERO_IMAGE_PRESETS[0].url,
      alt: slide.alt || ''
    });
    setModalOpen(true);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setFormData((prev) => ({ ...prev, image: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const payload = {
      ...formData,
      alt: formData.alt || formData.title
    };
    if (editingSlide) {
      studioStore.updateHeroSlide(editingSlide.id, payload);
    } else {
      studioStore.addHeroSlide(payload);
    }
    setModalOpen(false);
  };

  const handleDelete = (slide) => {
    if (slides.length <= 1) {
      window.alert('At least one banner slide is required on the homepage.');
      return;
    }
    if (window.confirm(`Remove banner slide "${slide.title}"?`)) {
      studioStore.deleteHeroSlide(slide.id);
    }
  };

  const handleReset = () => {
    if (window.confirm('Reset homepage hero slides & photos back to defaults?')) {
      studioStore.resetHeroSlides();
    }
  };

  return (
    <AdminLayout activeTab="hero">
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1.5rem',
          flexWrap: 'wrap',
          gap: '1rem'
        }}
      >
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 600, color: '#111827' }}>
            Hero Banners &amp; Home Photos
          </h1>
          <p style={{ fontSize: '0.82rem', color: '#6B7280' }}>
            Change landing page hero photos, headlines, and buttons. Updates apply live on the homepage.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={handleReset}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.72rem 1.05rem',
              borderRadius: '4px',
              border: '1px solid #D1D5DB',
              backgroundColor: '#FFFFFF',
              color: '#374151',
              fontSize: '0.8rem',
              fontWeight: 600
            }}
          >
            <RotateCcw size={14} />
            <span>Reset Defaults</span>
          </button>

          <button
            type="button"
            onClick={openNewModal}
            className="btn btn-primary"
            style={{
              backgroundColor: '#111827',
              borderColor: '#111827',
              color: '#FFFFFF',
              padding: '0.75rem 1.25rem',
              borderRadius: '4px',
              fontSize: '0.82rem'
            }}
          >
            <Plus size={15} />
            <span>Add Hero Slide</span>
          </button>
        </div>
      </div>

      {/* Hero Slides Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.25rem'
        }}
      >
        {slides.map((slide, idx) => (
          <div
            key={slide.id}
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '8px',
              border: '1px solid #E5E7EB',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div style={{ position: 'relative', aspectRatio: '16 / 9', backgroundColor: '#111827' }}>
                <img
                  src={slide.image}
                  alt={slide.alt || slide.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.9 }}
                />
                <span
                  style={{
                    position: 'absolute',
                    top: '0.75rem',
                    left: '0.75rem',
                    padding: '0.25rem 0.65rem',
                    borderRadius: '999px',
                    backgroundColor: 'rgba(17, 24, 39, 0.78)',
                    color: '#FFFFFF',
                    fontSize: '0.7rem',
                    fontWeight: 600
                  }}
                >
                  Slide {idx + 1} &middot; {slide.eyebrow}
                </span>
              </div>

              <div style={{ padding: '1rem 1.25rem' }}>
                <h2 style={{ fontSize: '1.05rem', fontWeight: 600, color: '#111827' }}>
                  {slide.title}
                </h2>
                <p style={{ fontSize: '0.8rem', color: '#6B7280', marginTop: '0.35rem', lineHeight: 1.5 }}>
                  {slide.subtitle}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.85rem' }}>
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 600,
                      padding: '0.25rem 0.6rem',
                      borderRadius: '999px',
                      backgroundColor: '#111827',
                      color: '#FFFFFF'
                    }}
                  >
                    {slide.primaryText}
                  </span>
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 500,
                      padding: '0.25rem 0.6rem',
                      borderRadius: '999px',
                      backgroundColor: '#F3F4F6',
                      color: '#374151',
                      border: '1px solid #E5E7EB'
                    }}
                  >
                    {slide.secondaryText}
                  </span>
                </div>
              </div>
            </div>

            <div
              style={{
                padding: '0.85rem 1.25rem',
                borderTop: '1px solid #F3F4F6',
                backgroundColor: '#F9FAFB',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <button
                type="button"
                onClick={() => openEditModal(slide)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  color: '#4F46E5'
                }}
              >
                <Edit size={14} />
                <span>Change Photo &amp; Text</span>
              </button>

              <button
                type="button"
                onClick={() => handleDelete(slide)}
                aria-label={`Delete slide ${slide.title}`}
                style={{ color: '#EF4444', padding: '0.25rem' }}
              >
                <Trash2 size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Slide Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={editingSlide ? 'Edit Hero Slide' : 'Add Hero Slide'}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(17, 24, 39, 0.55)',
            backdropFilter: 'blur(8px)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem'
          }}
          onClick={() => setModalOpen(false)}
        >
          <div
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '8px',
              width: '100%',
              maxWidth: '640px',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: '1.75rem',
              boxShadow: '0 24px 60px rgba(0,0,0,0.22)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '1.25rem',
                paddingBottom: '0.85rem',
                borderBottom: '1px solid #E5E7EB'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <ImageIcon size={18} style={{ color: '#111827' }} />
                <h2 style={{ fontSize: '1.15rem', fontWeight: 600, color: '#111827' }}>
                  {editingSlide ? 'Edit Hero Banner Photo & Text' : 'Add Hero Banner Slide'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                style={{ color: '#6B7280', padding: '0.25rem' }}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} style={{ display: 'grid', gap: '1rem' }}>
              {/* Live Photo Preview */}
              <div style={{ aspectRatio: '16 / 7', borderRadius: '6px', overflow: 'hidden', backgroundColor: '#111827' }}>
                <img
                  src={formData.image}
                  alt="Preview"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.35rem', color: '#374151' }}>
                  Choose Studio Photo Preset
                </label>
                <select
                  value={HERO_IMAGE_PRESETS.some((p) => p.url === formData.image) ? formData.image : ''}
                  onChange={(e) => e.target.value && setFormData({ ...formData, image: e.target.value })}
                  style={{ width: '100%', padding: '0.6rem 0.75rem', border: '1px solid #D1D5DB', borderRadius: '4px', fontSize: '0.85rem' }}
                >
                  <option value="">Custom URL / Uploaded Photo</option>
                  {HERO_IMAGE_PRESETS.map((p) => (
                    <option key={p.url} value={p.url}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.35rem', color: '#374151' }}>
                  Hero Photo URL or Upload New Image
                </label>
                <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                  <input
                    type="text"
                    required
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    placeholder="/images/hero_villa.jpg"
                    style={{ flex: 1, padding: '0.6rem 0.75rem', border: '1px solid #D1D5DB', borderRadius: '4px', fontSize: '0.82rem' }}
                  />
                  <label
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      padding: '0.58rem 0.9rem',
                      backgroundColor: '#F3F4F6',
                      border: '1px solid #D1D5DB',
                      borderRadius: '4px',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    <Upload size={14} />
                    <span>Upload Photo</span>
                    <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: 'none' }} />
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.35rem', color: '#374151' }}>
                    Top Label Pill *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.eyebrow}
                    onChange={(e) => setFormData({ ...formData, eyebrow: e.target.value })}
                    placeholder="e.g. Featured Home"
                    style={{ width: '100%', padding: '0.6rem 0.75rem', border: '1px solid #D1D5DB', borderRadius: '4px', fontSize: '0.85rem' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.35rem', color: '#374151' }}>
                    Main Headline *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. The House of Allay"
                    style={{ width: '100%', padding: '0.6rem 0.75rem', border: '1px solid #D1D5DB', borderRadius: '4px', fontSize: '0.85rem' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.35rem', color: '#374151' }}>
                  Short Description *
                </label>
                <input
                  type="text"
                  required
                  value={formData.subtitle}
                  onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                  placeholder="6,800 sq. ft. modern home in HSR Layout, Bengaluru."
                  style={{ width: '100%', padding: '0.6rem 0.75rem', border: '1px solid #D1D5DB', borderRadius: '4px', fontSize: '0.85rem' }}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.35rem', color: '#374151' }}>
                    Primary Button Text
                  </label>
                  <input
                    type="text"
                    value={formData.primaryText}
                    onChange={(e) => setFormData({ ...formData, primaryText: e.target.value })}
                    style={{ width: '100%', padding: '0.6rem 0.75rem', border: '1px solid #D1D5DB', borderRadius: '4px', fontSize: '0.85rem' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.35rem', color: '#374151' }}>
                    Primary Button Link
                  </label>
                  <select
                    value={formData.primaryLink}
                    onChange={(e) => setFormData({ ...formData, primaryLink: e.target.value })}
                    style={{ width: '100%', padding: '0.6rem 0.75rem', border: '1px solid #D1D5DB', borderRadius: '4px', fontSize: '0.85rem' }}
                  >
                    {LINK_PRESETS.map((l) => (
                      <option key={l.value} value={l.value}>
                        {l.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.35rem', color: '#374151' }}>
                    Secondary Button Text
                  </label>
                  <input
                    type="text"
                    value={formData.secondaryText}
                    onChange={(e) => setFormData({ ...formData, secondaryText: e.target.value })}
                    style={{ width: '100%', padding: '0.6rem 0.75rem', border: '1px solid #D1D5DB', borderRadius: '4px', fontSize: '0.85rem' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.35rem', color: '#374151' }}>
                    Secondary Button Link
                  </label>
                  <select
                    value={formData.secondaryLink}
                    onChange={(e) => setFormData({ ...formData, secondaryLink: e.target.value })}
                    style={{ width: '100%', padding: '0.6rem 0.75rem', border: '1px solid #D1D5DB', borderRadius: '4px', fontSize: '0.85rem' }}
                  >
                    {LINK_PRESETS.map((l) => (
                      <option key={l.value} value={l.value}>
                        {l.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'flex-end',
                  gap: '0.75rem',
                  paddingTop: '0.75rem',
                  borderTop: '1px solid #E5E7EB'
                }}
              >
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  style={{
                    padding: '0.65rem 1.15rem',
                    borderRadius: '4px',
                    border: '1px solid #D1D5DB',
                    backgroundColor: '#FFFFFF',
                    color: '#374151',
                    fontSize: '0.82rem',
                    fontWeight: 600
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    padding: '0.65rem 1.35rem',
                    borderRadius: '4px',
                    backgroundColor: '#111827',
                    color: '#FFFFFF',
                    fontSize: '0.82rem',
                    fontWeight: 600
                  }}
                >
                  {editingSlide ? 'Save Banner Photo' : 'Add Slide'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
