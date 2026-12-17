// THE ARTIHC STUDIO — Connected Reactive Data Store
// Connects to MySQL REST Endpoints at /api with LocalStorage fallback

import { 
  INITIAL_PROJECTS, 
  INITIAL_SERVICES, 
  INITIAL_CATEGORIES, 
  INITIAL_ENQUIRIES, 
  INITIAL_ANALYTICS 
} from './initialData';
import { INITIAL_SHOP_PRODUCTS, SHOP_CATEGORIES, INITIAL_HERO_SLIDES } from './shopData';

const API_BASE = import.meta.env.VITE_API_URL || '/api';

const STORAGE_KEYS = {
  PROJECTS: 'tas_projects_v3',
  SERVICES: 'tas_services_v3',
  CATEGORIES: 'tas_categories_v3',
  ENQUIRIES: 'tas_enquiries_v3',
  SHOP_PRODUCTS: 'tas_shop_products_v1',
  SHOP_CATEGORIES: 'tas_shop_categories_v1',
  HERO_SLIDES: 'tas_hero_slides_v1',
  CART: 'tas_shop_cart_v1',
  AUTH: 'tas_admin_session_v1'
};

function getStorage(key, fallback) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch (e) {
    console.warn(`LocalStorage read error for ${key}:`, e);
    return fallback;
  }
}

function setStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn(`LocalStorage write error for ${key}:`, e);
  }
}

class StudioStore {
  constructor() {
    this.projects = getStorage(STORAGE_KEYS.PROJECTS, INITIAL_PROJECTS);
    this.services = getStorage(STORAGE_KEYS.SERVICES, INITIAL_SERVICES);
    this.categories = getStorage(STORAGE_KEYS.CATEGORIES, INITIAL_CATEGORIES);
    this.enquiries = getStorage(STORAGE_KEYS.ENQUIRIES, INITIAL_ENQUIRIES);
    this.shopProducts = getStorage(STORAGE_KEYS.SHOP_PRODUCTS, INITIAL_SHOP_PRODUCTS);
    this.shopCategories = getStorage(STORAGE_KEYS.SHOP_CATEGORIES, SHOP_CATEGORIES);
    this.heroSlides = getStorage(STORAGE_KEYS.HERO_SLIDES, INITIAL_HERO_SLIDES);
    this.cart = getStorage(STORAGE_KEYS.CART, []);
    this.analytics = INITIAL_ANALYTICS;
    this.isServerConnected = false;
    this.listeners = new Set();

    // Trigger initial synchronization from MySQL API
    this.syncWithBackend();
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify() {
    this.listeners.forEach((listener) => listener(this));
  }

  // --- SYNC FROM BACKEND API ---
  async syncWithBackend() {
    try {
      const [projRes, servRes, catRes, enqRes, analRes] = await Promise.allSettled([
        fetch(`${API_BASE}/projects?status=published`),
        fetch(`${API_BASE}/services`),
        fetch(`${API_BASE}/categories`),
        fetch(`${API_BASE}/enquiries`),
        fetch(`${API_BASE}/analytics`)
      ]);

      let changed = false;

      if (projRes.status === 'fulfilled' && projRes.value.ok) {
        const data = await projRes.value.json();
        if (data.success && Array.isArray(data.data) && data.data.length > 0) {
          this.projects = data.data;
          setStorage(STORAGE_KEYS.PROJECTS, this.projects);
          changed = true;
        }
      }

      if (servRes.status === 'fulfilled' && servRes.value.ok) {
        const data = await servRes.value.json();
        if (data.success && Array.isArray(data.data) && data.data.length > 0) {
          this.services = data.data;
          setStorage(STORAGE_KEYS.SERVICES, this.services);
          changed = true;
        }
      }

      if (catRes.status === 'fulfilled' && catRes.value.ok) {
        const data = await catRes.value.json();
        if (data.success && Array.isArray(data.data) && data.data.length > 0) {
          this.categories = data.data;
          setStorage(STORAGE_KEYS.CATEGORIES, this.categories);
          changed = true;
        }
      }

      if (enqRes.status === 'fulfilled' && enqRes.value.ok) {
        const data = await enqRes.value.json();
        if (data.success && Array.isArray(data.data)) {
          this.enquiries = data.data;
          setStorage(STORAGE_KEYS.ENQUIRIES, this.enquiries);
          changed = true;
        }
      }

      if (analRes.status === 'fulfilled' && analRes.value.ok) {
        const data = await analRes.value.json();
        if (data.success && data.data) {
          this.analytics = data.data;
          changed = true;
        }
      }

      this.isServerConnected = true;
      if (changed) this.notify();
    } catch (err) {
      console.warn('[StudioStore] Running in offline/cache mode:', err.message);
      this.isServerConnected = false;
    }
  }

  // --- PROJECTS ---
  getProjects(filterCategory = 'all') {
    if (!filterCategory || filterCategory === 'all') {
      return this.projects.filter(p => p.status === 'published');
    }
    return this.projects.filter(p => p.status === 'published' && (p.category_slug === filterCategory || p.category === filterCategory));
  }

  getAllProjectsAdmin() {
    return this.projects;
  }

  getProjectBySlug(slug) {
    return this.projects.find(p => p.slug === slug);
  }

  async addProject(projectData) {
    const newProject = {
      id: Date.now(),
      slug: projectData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
      year: new Date().getFullYear().toString(),
      status: 'published',
      featured: false,
      aspect: 'aspect-cinema',
      placeholderTheme: 'arch-placeholder-warm',
      gallery: [],
      materials: [],
      ...projectData
    };

    // Optimistic update
    this.projects = [newProject, ...this.projects];
    setStorage(STORAGE_KEYS.PROJECTS, this.projects);
    this.notify();

    // Async sync to MySQL
    try {
      const res = await fetch(`${API_BASE}/projects`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProject)
      });
      if (res.ok) {
        const result = await res.json();
        if (result.id) newProject.id = result.id;
      }
    } catch (e) {
      console.warn('[StudioStore] Failed to sync project creation to MySQL:', e);
    }

    return newProject;
  }

  async updateProject(id, updates) {
    this.projects = this.projects.map(p => p.id === id ? { ...p, ...updates } : p);
    setStorage(STORAGE_KEYS.PROJECTS, this.projects);
    this.notify();

    try {
      await fetch(`${API_BASE}/projects/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
    } catch (e) {
      console.warn('[StudioStore] Failed to sync project update to MySQL:', e);
    }
  }

  async deleteProject(id) {
    this.projects = this.projects.filter(p => p.id !== id);
    setStorage(STORAGE_KEYS.PROJECTS, this.projects);
    this.notify();

    try {
      await fetch(`${API_BASE}/projects/${id}`, { method: 'DELETE' });
    } catch (e) {
      console.warn('[StudioStore] Failed to sync project deletion to MySQL:', e);
    }
  }

  // --- SERVICES ---
  getServices() {
    return this.services.filter(s => s.status === 'published').sort((a, b) => a.sort_order - b.sort_order);
  }

  getAllServicesAdmin() {
    return this.services.sort((a, b) => a.sort_order - b.sort_order);
  }

  async updateService(id, updates) {
    this.services = this.services.map(s => s.id === id ? { ...s, ...updates } : s);
    setStorage(STORAGE_KEYS.SERVICES, this.services);
    this.notify();

    try {
      await fetch(`${API_BASE}/services/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
    } catch (e) {
      console.warn('[StudioStore] Failed to sync service update to MySQL:', e);
    }
  }

  // --- ENQUIRIES ---
  getEnquiries() {
    return this.enquiries;
  }

  async submitEnquiry(formData) {
    const newEnquiry = {
      id: Date.now(),
      ...formData,
      status: 'new',
      created_at: new Date().toISOString()
    };

    // Optimistic local update
    this.enquiries = [newEnquiry, ...this.enquiries];
    setStorage(STORAGE_KEYS.ENQUIRIES, this.enquiries);
    this.notify();

    // Persist to MySQL endpoint
    try {
      const res = await fetch(`${API_BASE}/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        const result = await res.json();
        if (result.data) {
          this.enquiries[0] = result.data;
          setStorage(STORAGE_KEYS.ENQUIRIES, this.enquiries);
        }
      }
    } catch (e) {
      console.warn('[StudioStore] Enquiry saved locally; MySQL offline or syncing:', e);
    }

    return newEnquiry;
  }

  async updateEnquiryStatus(id, newStatus) {
    this.enquiries = this.enquiries.map(e => e.id === id ? { ...e, status: newStatus } : e);
    setStorage(STORAGE_KEYS.ENQUIRIES, this.enquiries);
    this.notify();

    try {
      await fetch(`${API_BASE}/enquiries/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
    } catch (e) {
      console.warn('[StudioStore] Failed to sync enquiry status to MySQL:', e);
    }
  }

  async deleteEnquiry(id) {
    this.enquiries = this.enquiries.filter(e => e.id !== id);
    setStorage(STORAGE_KEYS.ENQUIRIES, this.enquiries);
    this.notify();

    try {
      await fetch(`${API_BASE}/enquiries/${id}`, { method: 'DELETE' });
    } catch (e) {
      console.warn('[StudioStore] Failed to sync enquiry deletion to MySQL:', e);
    }
  }

  // --- AUTHENTICATION STATE ---
  getAuth() {
    return getStorage(STORAGE_KEYS.AUTH, { isAuthenticated: false, user: null });
  }

  async login(email, password) {
    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.session) {
          setStorage(STORAGE_KEYS.AUTH, data.session);
          return { success: true, session: data.session };
        }
      }
    } catch (e) {
      console.warn('[StudioStore] Falling back to local auth verification');
    }

    // Local fallback check
    if (email === 'admin@artihcstudio.com' && password === 'artihc2026') {
      const session = {
        isAuthenticated: true,
        user: { name: 'Principal Architect', email: 'admin@artihcstudio.com', role: 'owner' }
      };
      setStorage(STORAGE_KEYS.AUTH, session);
      return { success: true, session };
    }

    return { success: false, error: 'Invalid credentials. Use admin@artihcstudio.com / artihc2026' };
  }

  logout() {
    setStorage(STORAGE_KEYS.AUTH, { isAuthenticated: false, user: null });
  }

  // --- SHOP CATEGORIES, PRODUCTS & CART ---
  getShopCategories() {
    const hasAll = this.shopCategories.some((c) => c.id === 'all');
    return hasAll
      ? this.shopCategories
      : [{ id: 'all', label: 'All Products' }, ...this.shopCategories];
  }

  addShopCategory(label) {
    const cleanLabel = String(label || '').trim();
    if (!cleanLabel) return null;
    const baseSlug = cleanLabel
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '') || `cat-${Date.now()}`;
    let id = baseSlug;
    if (this.shopCategories.some((c) => c.id === id)) {
      id = `${baseSlug}-${Date.now().toString().slice(-4)}`;
    }
    const newCat = { id, label: cleanLabel };
    this.shopCategories = [...this.shopCategories, newCat];
    setStorage(STORAGE_KEYS.SHOP_CATEGORIES, this.shopCategories);
    this.notify();
    return newCat;
  }

  updateShopCategory(id, newLabel) {
    if (!id || id === 'all') return;
    const cleanLabel = String(newLabel || '').trim();
    if (!cleanLabel) return;
    this.shopCategories = this.shopCategories.map((c) =>
      c.id === id ? { ...c, label: cleanLabel } : c
    );
    this.shopProducts = this.shopProducts.map((p) =>
      p.category === id ? { ...p, categoryLabel: cleanLabel } : p
    );
    setStorage(STORAGE_KEYS.SHOP_CATEGORIES, this.shopCategories);
    setStorage(STORAGE_KEYS.SHOP_PRODUCTS, this.shopProducts);
    this.notify();
  }

  deleteShopCategory(id) {
    if (!id || id === 'all') return;
    this.shopCategories = this.shopCategories.filter((c) => c.id !== id);
    const fallbackCat = this.shopCategories.find((c) => c.id !== 'all') || {
      id: 'general',
      label: 'General'
    };
    this.shopProducts = this.shopProducts.map((p) =>
      p.category === id
        ? { ...p, category: fallbackCat.id, categoryLabel: fallbackCat.label }
        : p
    );
    setStorage(STORAGE_KEYS.SHOP_CATEGORIES, this.shopCategories);
    setStorage(STORAGE_KEYS.SHOP_PRODUCTS, this.shopProducts);
    this.notify();
  }

  getAllShopProductsAdmin() {
    return this.shopProducts;
  }

  addShopProduct(productData) {
    const numPrice = Math.max(0, Number(productData.price) || 0);
    const cat = this.shopCategories.find((c) => c.id === productData.category);
    const newProduct = {
      id: `shop-${Date.now()}`,
      name: String(productData.name || '').trim() || 'New Studio Product',
      category: productData.category || cat?.id || 'wardrobes',
      categoryLabel: productData.categoryLabel || cat?.label || 'Studio Product',
      price: numPrice,
      priceText: productData.priceText || `₹${numPrice.toLocaleString('en-IN')}`,
      tag: String(productData.tag || '').trim(),
      image: String(productData.image || '').trim() || '/images/allay_gal3.jpg',
      shortDesc: String(productData.shortDesc || '').trim(),
      fullDesc: String(productData.fullDesc || productData.shortDesc || '').trim(),
      specs: Array.isArray(productData.specs) ? productData.specs : [],
      featuredOnHome: Boolean(productData.featuredOnHome)
    };
    this.shopProducts = [newProduct, ...this.shopProducts];
    setStorage(STORAGE_KEYS.SHOP_PRODUCTS, this.shopProducts);
    this.notify();
    return newProduct;
  }

  updateShopProduct(id, updates) {
    this.shopProducts = this.shopProducts.map((p) => {
      if (p.id !== id) return p;
      const nextPrice = updates.price !== undefined ? Math.max(0, Number(updates.price) || 0) : p.price;
      const nextCatId = updates.category || p.category;
      const cat = this.shopCategories.find((c) => c.id === nextCatId);
      return {
        ...p,
        ...updates,
        price: nextPrice,
        priceText:
          updates.price !== undefined
            ? `₹${nextPrice.toLocaleString('en-IN')}`
            : updates.priceText || p.priceText,
        categoryLabel: updates.category
          ? updates.categoryLabel || cat?.label || p.categoryLabel
          : p.categoryLabel
      };
    });
    setStorage(STORAGE_KEYS.SHOP_PRODUCTS, this.shopProducts);
    this.notify();
  }

  deleteShopProduct(id) {
    this.shopProducts = this.shopProducts.filter((p) => p.id !== id);
    setStorage(STORAGE_KEYS.SHOP_PRODUCTS, this.shopProducts);
    this.notify();
  }

  getShopProducts(category = 'all') {
    if (!category || category === 'all') {
      return this.shopProducts;
    }
    return this.shopProducts.filter((p) => p.category === category);
  }

  getCart() {
    return this.cart;
  }

  getCartCount() {
    return this.cart.reduce((sum, item) => sum + item.qty, 0);
  }

  getCartTotal() {
    return this.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  }

  addToCart(product) {
    const existing = this.cart.find((item) => item.id === product.id);
    if (existing) {
      this.cart = this.cart.map((item) =>
        item.id === product.id ? { ...item, qty: item.qty + 1 } : item
      );
    } else {
      this.cart = [...this.cart, { ...product, qty: 1 }];
    }
    setStorage(STORAGE_KEYS.CART, this.cart);
    this.notify();
  }

  updateCartQty(productId, delta) {
    this.cart = this.cart
      .map((item) =>
        item.id === productId ? { ...item, qty: item.qty + delta } : item
      )
      .filter((item) => item.qty > 0);
    setStorage(STORAGE_KEYS.CART, this.cart);
    this.notify();
  }

  removeFromCart(productId) {
    this.cart = this.cart.filter((item) => item.id !== productId);
    setStorage(STORAGE_KEYS.CART, this.cart);
    this.notify();
  }

  // --- HERO BANNER SLIDES ---
  getHeroSlides() {
    return this.heroSlides && this.heroSlides.length > 0 ? this.heroSlides : INITIAL_HERO_SLIDES;
  }

  addHeroSlide(slideData) {
    const newSlide = {
      id: `hero-${Date.now()}`,
      eyebrow: String(slideData.eyebrow || 'Featured').trim(),
      title: String(slideData.title || 'Modern Space').trim(),
      subtitle: String(slideData.subtitle || '').trim(),
      primaryText: String(slideData.primaryText || 'Explore Shop').trim(),
      primaryLink: String(slideData.primaryLink || '/shop').trim(),
      secondaryText: String(slideData.secondaryText || 'Book Free Visit').trim(),
      secondaryLink: String(slideData.secondaryLink || '/contact').trim(),
      image: String(slideData.image || '/images/hero_villa.jpg').trim(),
      alt: String(slideData.alt || slideData.title || 'Studio showcase').trim()
    };
    this.heroSlides = [...this.heroSlides, newSlide];
    setStorage(STORAGE_KEYS.HERO_SLIDES, this.heroSlides);
    this.notify();
    return newSlide;
  }

  updateHeroSlide(id, updates) {
    this.heroSlides = this.heroSlides.map((s) =>
      s.id === id ? { ...s, ...updates } : s
    );
    setStorage(STORAGE_KEYS.HERO_SLIDES, this.heroSlides);
    this.notify();
  }

  deleteHeroSlide(id) {
    if (this.heroSlides.length <= 1) return;
    this.heroSlides = this.heroSlides.filter((s) => s.id !== id);
    setStorage(STORAGE_KEYS.HERO_SLIDES, this.heroSlides);
    this.notify();
  }

  resetHeroSlides() {
    localStorage.removeItem(STORAGE_KEYS.HERO_SLIDES);
    this.heroSlides = INITIAL_HERO_SLIDES;
    this.notify();
  }

  clearCart() {
    this.cart = [];
    setStorage(STORAGE_KEYS.CART, this.cart);
    this.notify();
  }

  // --- RESET TO SEED ---
  resetToDefaults() {
    localStorage.removeItem(STORAGE_KEYS.PROJECTS);
    localStorage.removeItem(STORAGE_KEYS.SERVICES);
    localStorage.removeItem(STORAGE_KEYS.CATEGORIES);
    localStorage.removeItem(STORAGE_KEYS.ENQUIRIES);
    localStorage.removeItem(STORAGE_KEYS.SHOP_PRODUCTS);
    localStorage.removeItem(STORAGE_KEYS.SHOP_CATEGORIES);
    localStorage.removeItem(STORAGE_KEYS.HERO_SLIDES);
    this.projects = INITIAL_PROJECTS;
    this.services = INITIAL_SERVICES;
    this.categories = INITIAL_CATEGORIES;
    this.enquiries = INITIAL_ENQUIRIES;
    this.shopProducts = INITIAL_SHOP_PRODUCTS;
    this.shopCategories = SHOP_CATEGORIES;
    this.heroSlides = INITIAL_HERO_SLIDES;
    this.notify();
    this.shopCategories = SHOP_CATEGORIES;
    this.notify();
  }
}

export const studioStore = new StudioStore();
