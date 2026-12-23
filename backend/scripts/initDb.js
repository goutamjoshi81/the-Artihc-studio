import mysql from 'mysql2/promise';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { buildDbConfig } from '../config/db.js';
import {
  INITIAL_CATEGORIES,
  INITIAL_PROJECTS,
  INITIAL_SERVICES
} from '../../frontend/src/data/initialData.js';
import {
  SHOP_CATEGORIES,
  INITIAL_SHOP_PRODUCTS,
  INITIAL_HERO_SLIDES
} from '../../frontend/src/data/shopData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const emptyOnly = process.argv.includes('--empty');

async function getConnection() {
  const cfg = buildDbConfig();
  const baseOpts = {
    host: cfg.host,
    port: cfg.port,
    user: cfg.user,
    password: cfg.password,
    multipleStatements: true,
    ...(cfg.ssl ? { ssl: cfg.ssl } : {})
  };

  // Try connecting directly to DB_NAME first (works on GoDaddy Managed MySQL); fall back to creating DB locally
  try {
    return {
      database: cfg.database,
      conn: await mysql.createConnection({ ...baseOpts, database: cfg.database })
    };
  } catch {
    const conn = await mysql.createConnection(baseOpts);
    await conn.query(
      `CREATE DATABASE IF NOT EXISTS \`${cfg.database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci; USE \`${cfg.database}\`;`
    );
    return { database: cfg.database, conn };
  }
}

async function initDatabase() {
  let connection;
  let database;
  try {
    ({ conn: connection, database } = await getConnection());
    console.log(`[InitDB] Connected cleanly to MySQL database '${database}'.`);
  } catch (err) {
    console.error(`[InitDB Error] Could not connect to MySQL server:`, err.message);
    process.exit(1);
  }

  try {
    // 1. Apply clean schema.sql
    const schemaPath = path.join(__dirname, '../database/schema.sql');
    const schemaSql = fs.readFileSync(schemaPath, 'utf8');
    await connection.query(schemaSql);
    console.log(`[InitDB] Schema verified.`);

    // 2. Purge any dummy enquiries and fake analytics numbers
    await connection.query(`TRUNCATE TABLE enquiries;`);
    await connection.query(`TRUNCATE TABLE analytics_metrics;`);
    await connection.query(`TRUNCATE TABLE analytics_page_views;`);
    await connection.query(`TRUNCATE TABLE analytics_events;`);
    console.log(`[InitDB] Cleared dummy enquiries and fake analytics counters.`);

    // Ensure admin user exists
    await connection.query(
      `INSERT INTO admin_users (name, email, password, role)
       VALUES ('Principal Architect', 'admin@artihcstudio.com', 'artihc2026', 'owner')
       ON DUPLICATE KEY UPDATE name=VALUES(name);`
    );

    if (emptyOnly) {
      await connection.query(`SET FOREIGN_KEY_CHECKS = 0;`);
      await connection.query(`TRUNCATE TABLE project_gallery;`);
      await connection.query(`TRUNCATE TABLE projects;`);
      await connection.query(`TRUNCATE TABLE categories;`);
      await connection.query(`TRUNCATE TABLE services;`);
      await connection.query(`TRUNCATE TABLE shop_products;`);
      await connection.query(`TRUNCATE TABLE shop_categories;`);
      await connection.query(`TRUNCATE TABLE hero_slides;`);
      await connection.query(`SET FOREIGN_KEY_CHECKS = 1;`);
      console.log(`[InitDB] --empty applied: all content tables cleared cleanly.`);
      return;
    }

    // 3. Seed Studio Categories & Portfolio Monographs
    for (const cat of INITIAL_CATEGORIES) {
      await connection.query(
        `INSERT INTO categories (id, name, slug, count)
         VALUES (?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE name=VALUES(name), count=VALUES(count);`,
        [cat.id, cat.name, cat.slug, cat.count]
      );
    }

    for (const p of INITIAL_PROJECTS) {
      await connection.query(
        `INSERT INTO projects (
          id, title, slug, category_id, type, location, area, scope, year,
          featured, status, cover_image, short_desc, full_desc, aspect,
          placeholder_theme, materials
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          title=VALUES(title), category_id=VALUES(category_id), type=VALUES(type),
          location=VALUES(location), area=VALUES(area), scope=VALUES(scope),
          year=VALUES(year), featured=VALUES(featured), status=VALUES(status),
          cover_image=VALUES(cover_image), short_desc=VALUES(short_desc),
          full_desc=VALUES(full_desc), aspect=VALUES(aspect),
          placeholder_theme=VALUES(placeholder_theme), materials=VALUES(materials);`,
        [
          p.id, p.title, p.slug, p.category_id, p.type, p.location, p.area,
          p.scope, p.year, p.featured ? 1 : 0, p.status, p.cover_image,
          p.short_desc, p.full_desc, p.aspect, p.placeholderTheme,
          JSON.stringify(p.materials || [])
        ]
      );

      if (p.gallery && p.gallery.length > 0) {
        for (let idx = 0; idx < p.gallery.length; idx++) {
          const g = p.gallery[idx];
          await connection.query(
            `INSERT INTO project_gallery (
              id, project_id, title, aspect, theme, caption, image, sort_order
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            ON DUPLICATE KEY UPDATE
              title=VALUES(title), aspect=VALUES(aspect), theme=VALUES(theme),
              caption=VALUES(caption), image=VALUES(image), sort_order=VALUES(sort_order);`,
            [
              g.id, p.id, g.title || p.title, g.aspect || 'aspect-editorial',
              g.theme || 'arch-placeholder-stone', g.caption || '', g.image || '', idx
            ]
          );
        }
      }
    }

    // 4. Seed Services
    for (const s of INITIAL_SERVICES) {
      await connection.query(
        `INSERT INTO services (
          id, title, slug, number, image, short_desc, full_desc, deliverables, sort_order, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          title=VALUES(title), number=VALUES(number), image=VALUES(image),
          short_desc=VALUES(short_desc), full_desc=VALUES(full_desc),
          deliverables=VALUES(deliverables), sort_order=VALUES(sort_order), status=VALUES(status);`,
        [
          s.id, s.title, s.slug, s.number, s.image, s.short_desc, s.full_desc,
          JSON.stringify(s.deliverables || []), s.sort_order, s.status
        ]
      );
    }

    // 5. Seed Hero Slides
    await connection.query(`DELETE FROM hero_slides;`);
    for (let idx = 0; idx < INITIAL_HERO_SLIDES.length; idx++) {
      const h = INITIAL_HERO_SLIDES[idx];
      await connection.query(
        `INSERT INTO hero_slides (
          eyebrow, title, subtitle, primary_text, primary_link,
          secondary_text, secondary_link, image, alt_text, sort_order
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?);`,
        [
          h.eyebrow, h.title, h.subtitle, h.primaryText, h.primaryLink,
          h.secondaryText, h.secondaryLink, h.image, h.alt, idx + 1
        ]
      );
    }

    // 6. Seed Shop Categories & Products
    for (let idx = 0; idx < SHOP_CATEGORIES.length; idx++) {
      const c = SHOP_CATEGORIES[idx];
      if (c.id === 'all') continue;
      await connection.query(
        `INSERT INTO shop_categories (slug, label, sort_order)
         VALUES (?, ?, ?)
         ON DUPLICATE KEY UPDATE label=VALUES(label), sort_order=VALUES(sort_order);`,
        [c.id, c.label, idx]
      );
    }

    await connection.query(`DELETE FROM shop_products;`);
    for (const p of INITIAL_SHOP_PRODUCTS) {
      await connection.query(
        `INSERT INTO shop_products (
          name, category_slug, category_label, price, price_text, tag,
          image, short_desc, full_desc, specs, featured_on_home
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);`,
        [
          p.name, p.category, p.categoryLabel, p.price, p.priceText, p.tag || '',
          p.image, p.shortDesc, p.fullDesc, JSON.stringify(p.specs || []),
          p.featuredOnHome ? 1 : 0
        ]
      );
    }

    console.log(`[InitDB] Database '${database}' cleanly initialized (0 dummy enquiries/analytics).`);
  } catch (err) {
    console.error(`[InitDB Error] Execution failed:`, err);
    process.exit(1);
  } finally {
    if (connection) await connection.end();
  }
}

initDatabase();
