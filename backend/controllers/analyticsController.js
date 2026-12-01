const db = require('../config/db');

exports.getTrends = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT ap.period_name, ass.severity_level, COUNT(*) as total
       FROM assessment_sessions ass
       JOIN assessment_periods ap ON ass.period_id = ap.id
       GROUP BY ap.period_name, ass.severity_level
       ORDER BY ap.start_date ASC, ass.severity_level ASC`
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.exportCsv = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT ap.period_name, ass.severity_level, COUNT(*) as total
       FROM assessment_sessions ass
       JOIN assessment_periods ap ON ass.period_id = ap.id
       GROUP BY ap.period_name, ass.severity_level
       ORDER BY ap.start_date ASC, ass.severity_level ASC`
    );

    let csv = 'Periode,Tingkat Keparahan,Jumlah\n';
    for (const r of rows) {
      csv += `${r.period_name},${r.severity_level},${r.total}\n`;
    }

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="laporan-tren.csv"');
    res.send(csv);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
