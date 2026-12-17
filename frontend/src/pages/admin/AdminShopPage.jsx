import React, { useState, useEffect } from 'react';
import {
  Plus,
  Edit,
  Trash2,
  X,
  ShoppingBag,
  Tag,
  Star,
  Check,
  Upload,
  FolderPlus
} from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import { studioStore } from '../../data/store';

const IMAGE_PRESETS = [
  { label: 'Fluted Glass Wardrobe', url: '/images/allay_gal3.jpg' },
  { label: 'Modern Kitchen Island', url: '/images/montique_gal2.jpg' },
  { label: 'Custom Timber Millwork', url: '/images/service_millwork.jpg' },
  { label: 'Built-In Luxury Kitchen', url: '/images/azure_gal1.jpg' },
  { label: 'Walk-In Dressing Suite', url: '/images/montique_gal1.jpg' },
  { label: 'Living Space & Ceiling Fan', url: '/images/allay_cover.jpg' },
  { label: 'Dining & Lighting Suite', url: '/images/allay_gal2.jpg' },
  { label: 'Architectural Villa Lounge', url: '/images/hero_villa.jpg' }
];

export default function AdminShopPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filterCategory, setFilterCategory] = useState('all');

  // Category creation / edit state
  const [newCategoryName, setNewCategoryName] = useState('');
  const [editingCatId, setEditingCatId] = useState(null);
  const [editingCatLabel, setEditingCatLabel] = useState('');

  // Inline quick category creation inside product modal
  const [inlineNewCat, setInlineNewCat] = useState('');
  const [showInlineCatInput, setShowInlineCatInput] = useState(false);

  // Product modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: 'wardrobes',
    price: '',
    tag: 'New Arrival',
    image: '/images/allay_gal3.jpg',
    shortDesc: '',
    fullDesc: '',
    specsText: 'Size: Standard Custom Fit\nFinish: Natural Oak / Matte Black\nWarranty: 2 Years On-Site Support',
    featuredOnHome: true
  });

  useEffect(() => {
    const update = () => {
      setProducts(studioStore.getAllShopProductsAdmin());
      setCategories(studioStore.getShopCategories());
    };
    update();
    return studioStore.subscribe(update);
  }, []);

  const selectableCategories = categories.filter((c) => c.id !== 'all');

  const filteredProducts =
    filterCategory === 'all'
      ? products
      : products.filter((p) => p.category === filterCategory);

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;
    studioStore.addShopCategory(newCategoryName);
    setNewCategoryName('');
  };

  const handleSaveCategoryRename = (id) => {
    if (editingCatLabel.trim()) {
      studioStore.updateShopCategory(id, editingCatLabel);
    }
    setEditingCatId(null);
    setEditingCatLabel('');
  };

  const handleDeleteCategory = (cat) => {
    const count = products.filter((p) => p.category === cat.id).length;
    const msg =
      count > 0
        ? `Delete category "${cat.label}"? Its ${count} item(s) will move to the first remaining category.`
        : `Delete category "${cat.label}"?`;
    if (window.confirm(msg)) {
      studioStore.deleteShopCategory(cat.id);
      if (filterCategory === cat.id) setFilterCategory('all');
    }
  };

  const openNewProductModal = () => {
    const defaultCat = selectableCategories[0]?.id || 'wardrobes';
    setEditingProduct(null);
    setShowInlineCatInput(false);
    setInlineNewCat('');
    setFormData({
      name: '',
      category: defaultCat,
      price: '',
      tag: 'New',
      image: IMAGE_PRESETS[0].url,
      shortDesc: '',
      fullDesc: '',
      specsText:
        'Size: Custom Fit\nMaterial: Teak Wood & Toughened Glass\nDelivery: Free delivery & installation',
      featuredOnHome: true
    });
    setModalOpen(true);
  };

  const openEditProductModal = (product) => {
    setEditingProduct(product);
    setShowInlineCatInput(false);
    setInlineNewCat('');
    const specsText = (product.specs || [])
      .map((s) => `${s.label}: ${s.value}`)
      .join('\n');
    setFormData({
      name: product.name || '',
      category: product.category || selectableCategories[0]?.id || 'wardrobes',
      price: product.price || '',
      tag: product.tag || '',
      image: product.image || '/images/allay_gal3.jpg',
      shortDesc: product.shortDesc || '',
      fullDesc: product.fullDesc || '',
      specsText,
      featuredOnHome: Boolean(product.featuredOnHome)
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

  const handleCreateInlineCategory = () => {
    if (!inlineNewCat.trim()) return;
    const created = studioStore.addShopCategory(inlineNewCat);
    if (created) {
      setFormData((prev) => ({ ...prev, category: created.id }));
      setInlineNewCat('');
      setShowInlineCatInput(false);
    }
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    const specs = formData.specsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const idx = line.indexOf(':');
        if (idx === -1) return { label: 'Detail', value: line };
        return {
          label: line.slice(0, idx).trim() || 'Detail',
          value: line.slice(idx + 1).trim()
        };
      });

    const catObj = selectableCategories.find((c) => c.id === formData.category);
    const payload = {
      name: formData.name,
      category: formData.category,
      categoryLabel: catObj?.label || formData.category,
      price: Number(formData.price) || 0,
      tag: formData.tag,
      image: formData.image,
      shortDesc: formData.shortDesc,
      fullDesc: formData.fullDesc || formData.shortDesc,
      specs,
      featuredOnHome: formData.featuredOnHome
    };

    if (editingProduct) {
      studioStore.updateShopProduct(editingProduct.id, payload);
    } else {
      studioStore.addShopProduct(payload);
    }
    setModalOpen(false);
  };

  const handleDeleteProduct = (product) => {
    if (window.confirm(`Delete shop item "${product.name}"?`)) {
      studioStore.deleteShopProduct(product.id);
    }
  };

  const toggleFeatured = (product) => {
    studioStore.updateShopProduct(product.id, { featuredOnHome: !product.featuredOnHome });
  };

  return (
    <AdminLayout activeTab="shop">
      {/* Header */}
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
            Shop Items &amp; Categories Management
          </h1>
          <p style={{ fontSize: '0.82rem', color: '#6B7280' }}>
            Add new products, manage prices, and create shop categories synced live to the storefront.
          </p>
        </div>

        <button
          type="button"
          onClick={openNewProductModal}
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
          <span>Add Shop Item</span>
        </button>
      </div>

      {/* Section 1: Shop Categories Manager */}
      <section
        style={{
          backgroundColor: '#FFFFFF',
          borderRadius: '6px',
          border: '1px solid #E5E7EB',
          padding: '1.25rem 1.5rem',
          marginBottom: '1.5rem'
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            marginBottom: '1rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Tag size={17} style={{ color: '#111827' }} />
            <h2 style={{ fontSize: '1rem', fontWeight: 600, color: '#111827' }}>
              Shop Categories ({selectableCategories.length})
            </h2>
          </div>

          <form
            onSubmit={handleAddCategory}
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}
          >
            <input
              type="text"
              required
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              placeholder="New category name (e.g. Smart Mirrors)"
              aria-label="New shop category name"
              style={{
                padding: '0.5rem 0.85rem',
                border: '1px solid #D1D5DB',
                borderRadius: '4px',
                fontSize: '0.82rem',
                minWidth: '240px'
              }}
            />
            <button
              type="submit"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                backgroundColor: '#111827',
                color: '#FFFFFF',
                padding: '0.52rem 1rem',
                borderRadius: '4px',
                fontSize: '0.8rem',
                fontWeight: 600
              }}
            >
              <FolderPlus size={14} />
              <span>Add Category</span>
            </button>
          </form>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
          {selectableCategories.map((cat) => {
            const count = products.filter((p) => p.category === cat.id).length;
            const isEditing = editingCatId === cat.id;

            return (
              <div
                key={cat.id}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.55rem',
                  padding: '0.45rem 0.75rem',
                  backgroundColor: '#F9FAFB',
                  border: '1px solid #E5E7EB',
                  borderRadius: '6px',
                  fontSize: '0.82rem'
                }}
              >
                {isEditing ? (
                  <>
                    <input
                      type="text"
                      value={editingCatLabel}
                      onChange={(e) => setEditingCatLabel(e.target.value)}
                      style={{
                        padding: '0.2rem 0.45rem',
                        border: '1px solid #9CA3AF',
                        borderRadius: '4px',
                        fontSize: '0.8rem',
                        width: '150px'
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => handleSaveCategoryRename(cat.id)}
                      aria-label="Save category name"
                      style={{ color: '#059669', padding: '0.15rem' }}
                    >
                      <Check size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingCatId(null)}
                      aria-label="Cancel rename"
                      style={{ color: '#6B7280', padding: '0.15rem' }}
                    >
                      <X size={15} />
                    </button>
                  </>
                ) : (
                  <>
                    <span style={{ fontWeight: 600, color: '#111827' }}>{cat.label}</span>
                    <span
                      style={{
                        fontSize: '0.7rem',
                        backgroundColor: '#E5E7EB',
                        color: '#374151',
                        padding: '0.1rem 0.45rem',
                        borderRadius: '999px',
                        fontWeight: 600
                      }}
                    >
                      {count}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingCatId(cat.id);
                        setEditingCatLabel(cat.label);
                      }}
                      aria-label={`Rename ${cat.label}`}
                      style={{ color: '#4F46E5', padding: '0.15rem' }}
                    >
                      <Edit size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteCategory(cat)}
                      aria-label={`Delete ${cat.label}`}
                      style={{ color: '#EF4444', padding: '0.15rem' }}
                    >
                      <Trash2 size={13} />
                    </button>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Filter Bar for Shop Items */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          marginBottom: '1rem',
          flexWrap: 'wrap'
        }}
      >
        {categories.map((cat) => {
          const active = filterCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilterCategory(cat.id)}
              style={{
                padding: '0.45rem 0.9rem',
                borderRadius: '999px',
                fontSize: '0.78rem',
                fontWeight: 600,
                backgroundColor: active ? '#111827' : '#FFFFFF',
                color: active ? '#FFFFFF' : '#4B5563',
                border: active ? '1px solid #111827' : '1px solid #D1D5DB'
              }}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Section 2: Shop Items Table */}
      <div
        style={{
          backgroundColor: '#FFFFFF',
          borderRadius: '6px',
          border: '1px solid #E5E7EB',
          overflowX: 'auto'
        }}
      >
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
          <thead>
            <tr
              style={{
                backgroundColor: '#F9FAFB',
                borderBottom: '1px solid #E5E7EB',
                color: '#4B5563',
                fontSize: '0.72rem',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}
            >
              <th style={{ padding: '0.85rem 1.25rem' }}>Product</th>
              <th style={{ padding: '0.85rem 1rem' }}>Category</th>
              <th style={{ padding: '0.85rem 1rem' }}>Price</th>
              <th style={{ padding: '0.85rem 1rem' }}>Badge / Tag</th>
              <th style={{ padding: '0.85rem 1rem' }}>Home Highlight</th>
              <th style={{ padding: '0.85rem 1.25rem', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ padding: '2rem', textAlign: 'center', color: '#6B7280' }}>
                  No shop items in this category yet. Click &ldquo;Add Shop Item&rdquo; to create one.
                </td>
              </tr>
            ) : (
              filteredProducts.map((product) => (
                <tr key={product.id} style={{ borderBottom: '1px solid #F3F4F6' }}>
                  <td style={{ padding: '0.9rem 1.25rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                      <img
                        src={product.image}
                        alt={product.name}
                        style={{
                          width: '52px',
                          height: '42px',
                          borderRadius: '4px',
                          objectFit: 'cover',
                          backgroundColor: '#F3F4F6',
                          flexShrink: 0
                        }}
                      />
                      <div>
                        <strong style={{ display: 'block', color: '#111827' }}>{product.name}</strong>
                        <span style={{ fontSize: '0.75rem', color: '#6B7280' }}>
                          {(product.shortDesc || '').slice(0, 56)}
                          {(product.shortDesc || '').length > 56 ? '...' : ''}
                        </span>
                      </div>
                    </div>
                  </td>

                  <td style={{ padding: '0.9rem 1rem' }}>
                    <span
                      style={{
                        display: 'inline-block',
                        padding: '0.25rem 0.65rem',
                        borderRadius: '999px',
                        fontSize: '0.72rem',
                        fontWeight: 600,
                        backgroundColor: '#F3F4F6',
                        color: '#374151'
                      }}
                    >
                      {product.categoryLabel}
                    </span>
                  </td>

                  <td style={{ padding: '0.9rem 1rem', fontWeight: 600, color: '#111827' }}>
                    {product.priceText}
                  </td>

                  <td style={{ padding: '0.9rem 1rem' }}>
                    {product.tag ? (
                      <span
                        style={{
                          display: 'inline-block',
                          padding: '0.2rem 0.55rem',
                          borderRadius: '999px',
                          fontSize: '0.7rem',
                          fontWeight: 600,
                          backgroundColor: '#ECFDF5',
                          color: '#065F46'
                        }}
                      >
                        {product.tag}
                      </span>
                    ) : (
                      <span style={{ fontSize: '0.75rem', color: '#9CA3AF' }}>None</span>
                    )}
                  </td>

                  <td style={{ padding: '0.9rem 1rem' }}>
                    <button
                      type="button"
                      onClick={() => toggleFeatured(product)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.3rem',
                        padding: '0.25rem 0.65rem',
                        borderRadius: '999px',
                        fontSize: '0.72rem',
                        fontWeight: 600,
                        backgroundColor: product.featuredOnHome ? '#FEF3C7' : '#F3F4F6',
                        color: product.featuredOnHome ? '#92400E' : '#6B7280'
                      }}
                    >
                      <Star
                        size={12}
                        fill={product.featuredOnHome ? '#D97706' : 'none'}
                        color={product.featuredOnHome ? '#D97706' : '#6B7280'}
                      />
                      <span>{product.featuredOnHome ? 'Featured' : 'Standard'}</span>
                    </button>
                  </td>

                  <td style={{ padding: '0.9rem 1.25rem', textAlign: 'right' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                      <button
                        type="button"
                        onClick={() => openEditProductModal(product)}
                        aria-label={`Edit ${product.name}`}
                        style={{ padding: '0.4rem', color: '#4F46E5' }}
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteProduct(product)}
                        aria-label={`Delete ${product.name}`}
                        style={{ padding: '0.4rem', color: '#EF4444' }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Add / Edit Shop Item Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={editingProduct ? 'Edit Shop Item' : 'Add Shop Item'}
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
              maxWidth: '680px',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: '1.75rem',
              boxShadow: '0 24px 60px rgba(0,0,0,0.2)'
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
                <ShoppingBag size={18} style={{ color: '#111827' }} />
                <h2 style={{ fontSize: '1.15rem', fontWeight: 600, color: '#111827' }}>
                  {editingProduct ? 'Edit Shop Item' : 'Add New Shop Item'}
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

            <form onSubmit={handleSaveProduct} style={{ display: 'grid', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.35rem', color: '#374151' }}>
                  Product Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Velvet Smart Wardrobe"
                  style={{ width: '100%', padding: '0.6rem 0.75rem', border: '1px solid #D1D5DB', borderRadius: '4px', fontSize: '0.85rem' }}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                    <label style={{ fontSize: '0.78rem', fontWeight: 600, color: '#374151' }}>
                      Category *
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowInlineCatInput((v) => !v)}
                      style={{ fontSize: '0.72rem', fontWeight: 600, color: '#4F46E5' }}
                    >
                      {showInlineCatInput ? 'Cancel' : '+ New Category'}
                    </button>
                  </div>

                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    style={{ width: '100%', padding: '0.6rem 0.75rem', border: '1px solid #D1D5DB', borderRadius: '4px', fontSize: '0.85rem' }}
                  >
                    {selectableCategories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.label}
                      </option>
                    ))}
                  </select>

                  {showInlineCatInput && (
                    <div style={{ display: 'flex', gap: '0.4rem', marginTop: '0.5rem' }}>
                      <input
                        type="text"
                        value={inlineNewCat}
                        onChange={(e) => setInlineNewCat(e.target.value)}
                        placeholder="Category name..."
                        style={{ flex: 1, padding: '0.45rem 0.6rem', border: '1px solid #D1D5DB', borderRadius: '4px', fontSize: '0.8rem' }}
                      />
                      <button
                        type="button"
                        onClick={handleCreateInlineCategory}
                        style={{ padding: '0.45rem 0.75rem', backgroundColor: '#111827', color: '#FFFFFF', borderRadius: '4px', fontSize: '0.78rem', fontWeight: 600 }}
                      >
                        Add
                      </button>
                    </div>
                  )}
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.35rem', color: '#374151' }}>
                    Price (₹ INR) *
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    placeholder="e.g. 85000"
                    style={{ width: '100%', padding: '0.6rem 0.75rem', border: '1px solid #D1D5DB', borderRadius: '4px', fontSize: '0.85rem' }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.35rem', color: '#374151' }}>
                    Badge / Tag
                  </label>
                  <input
                    type="text"
                    value={formData.tag}
                    onChange={(e) => setFormData({ ...formData, tag: e.target.value })}
                    placeholder="e.g. Best Seller, Low Noise"
                    style={{ width: '100%', padding: '0.6rem 0.75rem', border: '1px solid #D1D5DB', borderRadius: '4px', fontSize: '0.85rem' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.35rem', color: '#374151' }}>
                    Select Studio Photo Preset
                  </label>
                  <select
                    value={IMAGE_PRESETS.some((p) => p.url === formData.image) ? formData.image : ''}
                    onChange={(e) => e.target.value && setFormData({ ...formData, image: e.target.value })}
                    style={{ width: '100%', padding: '0.6rem 0.75rem', border: '1px solid #D1D5DB', borderRadius: '4px', fontSize: '0.85rem' }}
                  >
                    <option value="">Custom Image / Uploaded</option>
                    {IMAGE_PRESETS.map((preset) => (
                      <option key={preset.url} value={preset.url}>
                        {preset.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.35rem', color: '#374151' }}>
                  Image URL or Upload Image File
                </label>
                <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                  <input
                    type="text"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    placeholder="/images/allay_gal3.jpg"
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
                    <span>Upload</span>
                    <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: 'none' }} />
                  </label>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.35rem', color: '#374151' }}>
                  Short Description *
                </label>
                <input
                  type="text"
                  required
                  value={formData.shortDesc}
                  onChange={(e) => setFormData({ ...formData, shortDesc: e.target.value })}
                  placeholder="Simple one-line summary shown on product cards"
                  style={{ width: '100%', padding: '0.6rem 0.75rem', border: '1px solid #D1D5DB', borderRadius: '4px', fontSize: '0.85rem' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.35rem', color: '#374151' }}>
                  Full Description (Shown inside Quick-View Popup)
                </label>
                <textarea
                  rows={3}
                  value={formData.fullDesc}
                  onChange={(e) => setFormData({ ...formData, fullDesc: e.target.value })}
                  placeholder="Helpful product details in everyday words..."
                  style={{ width: '100%', padding: '0.6rem 0.75rem', border: '1px solid #D1D5DB', borderRadius: '4px', fontSize: '0.85rem' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.35rem', color: '#374151' }}>
                  Specifications (One per line, Label: Value)
                </label>
                <textarea
                  rows={3}
                  value={formData.specsText}
                  onChange={(e) => setFormData({ ...formData, specsText: e.target.value })}
                  placeholder="Size: 8 ft × 7 ft&#10;Material: Natural Oak & Glass"
                  style={{ width: '100%', padding: '0.6rem 0.75rem', border: '1px solid #D1D5DB', borderRadius: '4px', fontSize: '0.82rem', fontFamily: 'monospace' }}
                />
              </div>

              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem', fontWeight: 500, color: '#111827', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={formData.featuredOnHome}
                  onChange={(e) => setFormData({ ...formData, featuredOnHome: e.target.checked })}
                />
                <span>Highlight on Landing Page Shop Section</span>
              </label>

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
                  {editingProduct ? 'Save Changes' : 'Save Shop Item'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
