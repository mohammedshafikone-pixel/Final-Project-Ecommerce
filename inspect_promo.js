const p = require('./db');
(async () => {
  try {
    const [a] = await p.query('SHOW CREATE TABLE promo_code_usage_new');
    console.log('\n=== TABLE STRUCTURE ===');
    console.log(a[0]['Create Table']);
    const [b] = await p.query(
      `SELECT TRIGGER_NAME, ACTION_TIMING, EVENT_MANIPULATION
       FROM information_schema.TRIGGERS
       WHERE TRIGGER_SCHEMA = DATABASE()
       AND EVENT_OBJECT_TABLE = ?`,
      ['promo_code_usage_new']
    );
    console.log('\n=== TRIGGERS ===');
    console.log(b);
    const [c] = await p.query('SELECT * FROM promo_code_usage_new');
    console.log('\n=== EXISTING ROWS ===');
    console.log(c);
  } catch (e) {
    console.error(e.message);
  } finally {
    await p.end();
  }
})();
