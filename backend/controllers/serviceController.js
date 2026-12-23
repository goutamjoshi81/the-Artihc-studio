import pool from '../config/db.js';

export async function getAllServices(req, res) {
  try {
    const { status } = req.query;
    let query = `SELECT * FROM services`;
    const params = [];

    if (status && status !== 'all') {
      query += ` WHERE status = ?`;
      params.push(status);
    } else if (!status) {
      query += ` WHERE status = 'published'`;
    }

    query += ` ORDER BY sort_order ASC, id ASC`;

    const [rows] = await pool.query(query, params);

    const services = rows.map(s => ({
      id: s.id,
      title: s.title,
      slug: s.slug,
      number: s.number,
      image: s.image,
      short_desc: s.short_desc,
      full_desc: s.full_desc,
      deliverables: typeof s.deliverables === 'string' ? JSON.parse(s.deliverables) : (s.deliverables || []),
      sort_order: s.sort_order,
      status: s.status
    }));

    res.json({ success: true, count: services.length, data: services });
  } catch (err) {
    console.error('Error fetching services:', err);
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function createService(req, res) {
  try {
    const s = req.body;
    const [[countRow]] = await pool.query(`SELECT COUNT(*) AS cnt FROM services`);
    const nextOrder = Number(s.sort_order || (Number(countRow?.cnt || 0) + 1));
    const number = s.number || String(nextOrder).padStart(2, '0');

    let slug =
      s.slug ||
      String(s.title || 'service')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');
    const [existing] = await pool.query(`SELECT id FROM services WHERE slug = ?`, [slug]);
    if (existing.length > 0) {
      slug = `${slug}-${Date.now().toString().slice(-4)}`;
    }

    const [result] = await pool.query(
      `INSERT INTO services (
        title, slug, number, image, short_desc, full_desc, deliverables, sort_order, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        s.title || 'Studio Discipline',
        slug,
        number,
        s.image || '/images/service_planning.jpg',
        s.short_desc || '',
        s.full_desc || s.short_desc || '',
        JSON.stringify(Array.isArray(s.deliverables) ? s.deliverables : []),
        nextOrder,
        s.status || 'published'
      ]
    );

    res.status(201).json({
      success: true,
      message: 'Service created successfully',
      data: {
        id: result.insertId,
        title: s.title || 'Studio Discipline',
        slug,
        number,
        image: s.image || '/images/service_planning.jpg',
        short_desc: s.short_desc || '',
        full_desc: s.full_desc || s.short_desc || '',
        deliverables: Array.isArray(s.deliverables) ? s.deliverables : [],
        sort_order: nextOrder,
        status: s.status || 'published'
      }
    });
  } catch (err) {
    console.error('Error creating service:', err);
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function updateService(req, res) {
  try {
    const { id } = req.params;
    const s = req.body;

    await pool.query(
      `UPDATE services SET
        title = COALESCE(?, title),
        short_desc = COALESCE(?, short_desc),
        full_desc = COALESCE(?, full_desc),
        image = COALESCE(?, image),
        deliverables = COALESCE(?, deliverables),
        sort_order = COALESCE(?, sort_order),
        status = COALESCE(?, status)
       WHERE id = ?`,
      [
        s.title ?? null,
        s.short_desc ?? null,
        s.full_desc ?? null,
        s.image ?? null,
        s.deliverables ? JSON.stringify(s.deliverables) : null,
        s.sort_order ?? null,
        s.status ?? null,
        id
      ]
    );

    res.json({ success: true, message: 'Service updated successfully' });
  } catch (err) {
    console.error('Error updating service:', err);
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function deleteService(req, res) {
  try {
    const { id } = req.params;
    await pool.query(`DELETE FROM services WHERE id = ?`, [id]);
    res.json({ success: true, message: 'Service deleted successfully' });
  } catch (err) {
    console.error('Error deleting service:', err);
    res.status(500).json({ success: false, error: err.message });
  }
}
