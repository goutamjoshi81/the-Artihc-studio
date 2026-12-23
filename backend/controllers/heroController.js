import pool from '../config/db.js';

function mapSlideRow(r) {
  return {
    id: r.id,
    eyebrow: r.eyebrow,
    title: r.title,
    subtitle: r.subtitle,
    primaryText: r.primary_text,
    primaryLink: r.primary_link,
    secondaryText: r.secondary_text,
    secondaryLink: r.secondary_link,
    image: r.image,
    alt: r.alt_text,
    sort_order: r.sort_order
  };
}

export async function getAllHeroSlides(req, res) {
  try {
    const [rows] = await pool.query(
      `SELECT * FROM hero_slides ORDER BY sort_order ASC, id ASC`
    );
    res.json({ success: true, count: rows.length, data: rows.map(mapSlideRow) });
  } catch (err) {
    console.error('Error fetching hero slides:', err);
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function createHeroSlide(req, res) {
  try {
    const s = req.body;
    const [[countRow]] = await pool.query(`SELECT COUNT(*) AS cnt FROM hero_slides`);
    const nextOrder = s.sort_order ?? Number(countRow?.cnt || 0) + 1;

    const [result] = await pool.query(
      `INSERT INTO hero_slides (
        eyebrow, title, subtitle, primary_text, primary_link,
        secondary_text, secondary_link, image, alt_text, sort_order
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        String(s.eyebrow || 'Featured').trim(),
        String(s.title || 'Modern Space').trim(),
        String(s.subtitle || '').trim(),
        String(s.primaryText || 'Explore Shop').trim(),
        String(s.primaryLink || '/shop').trim(),
        String(s.secondaryText || 'Book Free Visit').trim(),
        String(s.secondaryLink || '/contact').trim(),
        String(s.image || '/images/hero_villa.jpg').trim(),
        String(s.alt || s.title || 'Studio showcase').trim(),
        nextOrder
      ]
    );

    const [createdRows] = await pool.query(`SELECT * FROM hero_slides WHERE id = ?`, [result.insertId]);
    res.status(201).json({
      success: true,
      message: 'Hero slide created successfully',
      data: mapSlideRow(createdRows[0])
    });
  } catch (err) {
    console.error('Error creating hero slide:', err);
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function updateHeroSlide(req, res) {
  try {
    const { id } = req.params;
    const s = req.body;

    await pool.query(
      `UPDATE hero_slides SET
        eyebrow = COALESCE(?, eyebrow),
        title = COALESCE(?, title),
        subtitle = COALESCE(?, subtitle),
        primary_text = COALESCE(?, primary_text),
        primary_link = COALESCE(?, primary_link),
        secondary_text = COALESCE(?, secondary_text),
        secondary_link = COALESCE(?, secondary_link),
        image = COALESCE(?, image),
        alt_text = COALESCE(?, alt_text),
        sort_order = COALESCE(?, sort_order)
       WHERE id = ?`,
      [
        s.eyebrow ?? null,
        s.title ?? null,
        s.subtitle ?? null,
        s.primaryText ?? null,
        s.primaryLink ?? null,
        s.secondaryText ?? null,
        s.secondaryLink ?? null,
        s.image ?? null,
        s.alt ?? null,
        s.sort_order ?? null,
        id
      ]
    );

    const [rows] = await pool.query(`SELECT * FROM hero_slides WHERE id = ?`, [id]);
    res.json({
      success: true,
      message: 'Hero slide updated successfully',
      data: rows[0] ? mapSlideRow(rows[0]) : null
    });
  } catch (err) {
    console.error('Error updating hero slide:', err);
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function deleteHeroSlide(req, res) {
  try {
    const { id } = req.params;
    await pool.query(`DELETE FROM hero_slides WHERE id = ?`, [id]);
    res.json({ success: true, message: 'Hero slide deleted successfully' });
  } catch (err) {
    console.error('Error deleting hero slide:', err);
    res.status(500).json({ success: false, error: err.message });
  }
}
