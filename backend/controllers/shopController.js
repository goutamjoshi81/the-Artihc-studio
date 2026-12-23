import pool from '../config/db.js';

function toSlug(text, fallbackPrefix = 'cat') {
  const base = String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
  return base || `${fallbackPrefix}-${Date.now()}`;
}

function mapProductRow(r) {
  return {
    id: r.id,
    name: r.name,
    category: r.category_slug,
    categoryLabel: r.category_label,
    price: Number(r.price) || 0,
    priceText: r.price_text,
    tag: r.tag || '',
    image: r.image,
    shortDesc: r.short_desc,
    fullDesc: r.full_desc,
    specs: typeof r.specs === 'string' ? JSON.parse(r.specs) : (r.specs || []),
    featuredOnHome: Boolean(r.featured_on_home)
  };
}

// --- SHOP CATEGORIES ---

export async function getShopCategories(req, res) {
  try {
    const [rows] = await pool.query(
      `SELECT id, slug, label, sort_order FROM shop_categories ORDER BY sort_order ASC, id ASC`
    );
    const categories = [
      { id: 'all', label: 'All Products' },
      ...rows
        .filter((r) => r.slug !== 'all')
        .map((r) => ({ id: r.slug, dbId: r.id, label: r.label }))
    ];
    res.json({ success: true, data: categories });
  } catch (err) {
    console.error('Error fetching shop categories:', err);
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function createShopCategory(req, res) {
  try {
    const cleanLabel = String(req.body.label || '').trim();
    if (!cleanLabel) {
      return res.status(400).json({ success: false, error: 'Category label is required' });
    }

    let slug = toSlug(req.body.slug || cleanLabel);
    const [existing] = await pool.query(`SELECT id FROM shop_categories WHERE slug = ?`, [slug]);
    if (existing.length > 0) {
      slug = `${slug}-${Date.now().toString().slice(-4)}`;
    }

    const [[countRow]] = await pool.query(`SELECT COUNT(*) AS cnt FROM shop_categories`);
    const nextOrder = Number(countRow?.cnt || 0) + 1;

    const [result] = await pool.query(
      `INSERT INTO shop_categories (slug, label, sort_order) VALUES (?, ?, ?)`,
      [slug, cleanLabel, nextOrder]
    );

    res.status(201).json({
      success: true,
      data: { id: slug, dbId: result.insertId, label: cleanLabel }
    });
  } catch (err) {
    console.error('Error creating shop category:', err);
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function updateShopCategory(req, res) {
  try {
    const { id } = req.params; // slug or numeric id
    const cleanLabel = String(req.body.label || '').trim();
    if (!cleanLabel) {
      return res.status(400).json({ success: false, error: 'Category label is required' });
    }

    const [rows] = await pool.query(
      `SELECT id, slug FROM shop_categories WHERE slug = ? OR id = ? LIMIT 1`,
      [id, Number(id) || -1]
    );
    if (rows.length === 0) {
      return res.status(404).json({ success: false, error: 'Shop category not found' });
    }

    const cat = rows[0];
    await pool.query(`UPDATE shop_categories SET label = ? WHERE id = ?`, [cleanLabel, cat.id]);
    await pool.query(`UPDATE shop_products SET category_label = ? WHERE category_slug = ?`, [
      cleanLabel,
      cat.slug
    ]);

    res.json({ success: true, data: { id: cat.slug, dbId: cat.id, label: cleanLabel } });
  } catch (err) {
    console.error('Error updating shop category:', err);
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function deleteShopCategory(req, res) {
  try {
    const { id } = req.params; // slug or numeric id
    if (id === 'all') {
      return res.status(400).json({ success: false, error: 'Cannot delete All Products tab' });
    }

    const [rows] = await pool.query(
      `SELECT id, slug FROM shop_categories WHERE slug = ? OR id = ? LIMIT 1`,
      [id, Number(id) || -1]
    );
    if (rows.length === 0) {
      return res.status(404).json({ success: false, error: 'Shop category not found' });
    }

    const target = rows[0];
    await pool.query(`DELETE FROM shop_categories WHERE id = ?`, [target.id]);

    const [remaining] = await pool.query(
      `SELECT slug, label FROM shop_categories WHERE slug != 'all' ORDER BY sort_order ASC, id ASC LIMIT 1`
    );
    const fallback = remaining[0] || { slug: 'general', label: 'General' };

    await pool.query(
      `UPDATE shop_products SET category_slug = ?, category_label = ? WHERE category_slug = ?`,
      [fallback.slug, fallback.label, target.slug]
    );

    res.json({ success: true, message: 'Shop category deleted' });
  } catch (err) {
    console.error('Error deleting shop category:', err);
    res.status(500).json({ success: false, error: err.message });
  }
}

// --- SHOP PRODUCTS ---

export async function getShopProducts(req, res) {
  try {
    const { category } = req.query;
    let query = `SELECT * FROM shop_products`;
    const params = [];

    if (category && category !== 'all') {
      query += ` WHERE category_slug = ?`;
      params.push(category);
    }

    query += ` ORDER BY id DESC`;

    const [rows] = await pool.query(query, params);
    res.json({ success: true, count: rows.length, data: rows.map(mapProductRow) });
  } catch (err) {
    console.error('Error fetching shop products:', err);
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function createShopProduct(req, res) {
  try {
    const p = req.body;
    const numPrice = Math.max(0, Number(p.price) || 0);
    const categorySlug = String(p.category || 'wardrobes').trim();

    let categoryLabel = String(p.categoryLabel || '').trim();
    if (!categoryLabel) {
      const [catRows] = await pool.query(
        `SELECT label FROM shop_categories WHERE slug = ? LIMIT 1`,
        [categorySlug]
      );
      categoryLabel = catRows[0]?.label || 'Studio Product';
    }

    const priceText = p.priceText || `₹${numPrice.toLocaleString('en-IN')}`;
    const shortDesc = String(p.shortDesc || '').trim();
    const fullDesc = String(p.fullDesc || shortDesc).trim();

    const [result] = await pool.query(
      `INSERT INTO shop_products (
        name, category_slug, category_label, price, price_text, tag,
        image, short_desc, full_desc, specs, featured_on_home
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        String(p.name || '').trim() || 'New Studio Product',
        categorySlug,
        categoryLabel,
        numPrice,
        priceText,
        String(p.tag || '').trim(),
        String(p.image || '').trim() || '/images/allay_gal3.jpg',
        shortDesc,
        fullDesc,
        JSON.stringify(Array.isArray(p.specs) ? p.specs : []),
        p.featuredOnHome ? 1 : 0
      ]
    );

    const [rows] = await pool.query(`SELECT * FROM shop_products WHERE id = ?`, [result.insertId]);
    res.status(201).json({
      success: true,
      message: 'Shop product created successfully',
      data: mapProductRow(rows[0])
    });
  } catch (err) {
    console.error('Error creating shop product:', err);
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function updateShopProduct(req, res) {
  try {
    const { id } = req.params;
    const p = req.body;

    const nextPrice =
      p.price !== undefined ? Math.max(0, Number(p.price) || 0) : null;
    const nextPriceText =
      p.price !== undefined
        ? `₹${nextPrice.toLocaleString('en-IN')}`
        : p.priceText ?? null;

    let categoryLabel = p.categoryLabel ?? null;
    if (p.category && !categoryLabel) {
      const [catRows] = await pool.query(
        `SELECT label FROM shop_categories WHERE slug = ? LIMIT 1`,
        [p.category]
      );
      categoryLabel = catRows[0]?.label || null;
    }

    await pool.query(
      `UPDATE shop_products SET
        name = COALESCE(?, name),
        category_slug = COALESCE(?, category_slug),
        category_label = COALESCE(?, category_label),
        price = COALESCE(?, price),
        price_text = COALESCE(?, price_text),
        tag = COALESCE(?, tag),
        image = COALESCE(?, image),
        short_desc = COALESCE(?, short_desc),
        full_desc = COALESCE(?, full_desc),
        specs = COALESCE(?, specs),
        featured_on_home = COALESCE(?, featured_on_home)
       WHERE id = ?`,
      [
        p.name ?? null,
        p.category ?? null,
        categoryLabel,
        nextPrice,
        nextPriceText,
        p.tag ?? null,
        p.image ?? null,
        p.shortDesc ?? null,
        p.fullDesc ?? null,
        p.specs ? JSON.stringify(p.specs) : null,
        p.featuredOnHome !== undefined ? (p.featuredOnHome ? 1 : 0) : null,
        id
      ]
    );

    const [rows] = await pool.query(`SELECT * FROM shop_products WHERE id = ?`, [id]);
    res.json({
      success: true,
      message: 'Shop product updated successfully',
      data: rows[0] ? mapProductRow(rows[0]) : null
    });
  } catch (err) {
    console.error('Error updating shop product:', err);
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function deleteShopProduct(req, res) {
  try {
    const { id } = req.params;
    await pool.query(`DELETE FROM shop_products WHERE id = ?`, [id]);
    res.json({ success: true, message: 'Shop product deleted successfully' });
  } catch (err) {
    console.error('Error deleting shop product:', err);
    res.status(500).json({ success: false, error: err.message });
  }
}
