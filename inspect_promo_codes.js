const p = require('./db');
(async () => {
  try {
    const [structure] = await p.query('SHOW CREATE TABLE promo_codes');
    console.log('=== PROMO CODES STRUCTURE ===');
    console.log(structure[0]['Create Table']);
    const [rows] = await p.query(
      `SELECT promo_code_id, code, usage_limit, times_used, is_active
       FROM promo_codes
       ORDER BY promo_code_id`
    );
    console.log('\n=== PROMO CODE DATA ===');
    console.table(rows);
  } catch (e) {
    console.error(e.message);
  } finally {
    await p.end();
  }
})();
