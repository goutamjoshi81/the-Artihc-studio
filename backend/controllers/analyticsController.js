import pool from '../config/db.js';

const DEFAULT_EVENT_NAMES = [
  'page_view',
  'project_view',
  'service_view',
  'shop_view',
  'enquiry_start',
  'enquiry_submit',
  'whatsapp_click'
];

export async function getAnalytics(req, res) {
  try {
    const [pageRows] = await pool.query(
      `SELECT path, title, views FROM analytics_page_views ORDER BY views DESC LIMIT 10`
    );
    const [eventRows] = await pool.query(
      `SELECT event_name, count FROM analytics_events`
    );
    const [[{ totalEnquiries }]] = await pool.query(
      `SELECT COUNT(*) AS totalEnquiries FROM enquiries`
    );

    const eventMap = new Map(eventRows.map((e) => [e.event_name, Number(e.count) || 0]));
    const totalPageViews = pageRows.reduce((sum, r) => sum + (Number(r.views) || 0), 0) || (eventMap.get('page_view') || 0);
    const enquiriesCount = Number(totalEnquiries) || 0;
    const conversionPct =
      totalPageViews > 0 ? `${((enquiriesCount / totalPageViews) * 100).toFixed(1)}%` : '0%';

    const data = {
      summary: {
        monthlyVisitors: totalPageViews,
        pageViews: totalPageViews,
        avgSessionDuration: totalPageViews > 0 ? 'Live DB' : '0m 00s',
        bounceRate: '0%',
        activeLiveSessions: 0,
        conversionRate: conversionPct
      },
      topPages: pageRows.map((r) => ({
        path: r.path,
        title: r.title,
        views: Number(r.views) || 0
      })),
      clarityStats: {
        recordingsCount: 0,
        deadClicksPct: '0%',
        rageClicksPct: '0%',
        scrollDepthAvg: '0%',
        clarityProjectId: process.env.CLARITY_PROJECT_ID || 'Not Configured'
      },
      ga4Stats: {
        measurementId: process.env.GA4_MEASUREMENT_ID || 'Not Configured',
        events: DEFAULT_EVENT_NAMES.map((name) => ({
          name,
          count: name === 'enquiry_submit'
            ? Math.max(enquiriesCount, eventMap.get('enquiry_submit') || 0)
            : eventMap.get(name) || 0
        }))
      }
    };

    res.json({ success: true, data });
  } catch (err) {
    console.error('Error fetching analytics:', err);
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function trackAnalyticsEvent(req, res) {
  try {
    const { event = 'page_view', path: pagePath, title } = req.body || {};
    const cleanEvent = String(event).slice(0, 100);

    await pool.query(
      `INSERT INTO analytics_events (event_name, count)
       VALUES (?, 1)
       ON DUPLICATE KEY UPDATE count = count + 1`,
      [cleanEvent]
    );

    if (cleanEvent === 'page_view' && pagePath) {
      const cleanPath = String(pagePath).slice(0, 255);
      const cleanTitle = String(title || cleanPath).slice(0, 255);
      await pool.query(
        `INSERT INTO analytics_page_views (path, title, views)
         VALUES (?, ?, 1)
         ON DUPLICATE KEY UPDATE views = views + 1, title = VALUES(title)`,
        [cleanPath, cleanTitle]
      );
    }

    res.json({ success: true });
  } catch (err) {
    console.error('Error tracking analytics:', err);
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, error: 'Email and password required' });
    }

    const [rows] = await pool.query(
      `SELECT id, name, email, role FROM admin_users WHERE email = ? AND password = ?`,
      [email, password]
    );

    if (rows.length === 0) {
      return res.status(401).json({ success: false, error: 'Invalid credentials.' });
    }

    const user = rows[0];
    res.json({
      success: true,
      session: {
        isAuthenticated: true,
        user: { name: user.name, email: user.email, role: user.role }
      }
    });
  } catch (err) {
    console.error('Error logging in:', err);
    res.status(500).json({ success: false, error: err.message });
  }
}
