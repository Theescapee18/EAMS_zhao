const { sql, poolPromise } = require('../config/db');
const bcrypt = require('bcryptjs');

exports.getTeacherList = async () => {
  try {
    const pool = await poolPromise;
    const result = await pool.request()
      .query("SELECT jsdm, jsxm, dwmc FROM JW_JSXX WHERE zt = '在职' ORDER BY jsxm");
    return result.recordset;
  } catch (err) {
    throw err;
  }
};

exports.getTeacherByCode = async (jsdm) => {
  try {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('jsdm', sql.NVarChar, jsdm)
      .query('SELECT * FROM JW_JSXX WHERE jsdm = @jsdm');
    return result.recordset[0];
  } catch (err) {
    throw err;
  }
};

exports.checkTeacherAccount = async (jsdm) => {
  try {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('jsdm', sql.NVarChar, jsdm)
      .query('SELECT * FROM JW_JSZH WHERE jsdm = @jsdm');
    return result.recordset[0];
  } catch (err) {
    throw err;
  }
};

exports.registerTeacher = async (jsdm, jsxm, password) => {
  try {
    const pool = await poolPromise;
    
    const hashedPassword = await bcrypt.hash(password, 10);
    
    await pool.request()
      .input('jsdm', sql.NVarChar, jsdm)
      .input('jsxm', sql.NVarChar, jsxm)
      .input('password', sql.NVarChar, hashedPassword)
      .query(`
        INSERT INTO JW_JSZH (jsdm, jsxm, password, zt)
        VALUES (@jsdm, @jsxm, @password, '正常')
      `);
    return true;
  } catch (err) {
    throw err;
  }
};

exports.teacherLogin = async (jsdm, password) => {
  try {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('jsdm', sql.NVarChar, jsdm)
      .query("SELECT * FROM JW_JSZH WHERE jsdm = @jsdm AND zt = '正常'");
    
    if (result.recordset.length === 0) {
      return null;
    }
    
    const account = result.recordset[0];
    const isValid = await bcrypt.compare(password, account.password);
    
    if (!isValid) {
      return null;
    }
    
    await pool.request()
      .input('jsdm', sql.NVarChar, jsdm)
      .query('UPDATE JW_JSZH SET lgsj = GETDATE() WHERE jsdm = @jsdm');
    
    return account;
  } catch (err) {
    throw err;
  }
};