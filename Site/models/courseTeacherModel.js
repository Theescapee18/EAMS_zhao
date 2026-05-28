const { sql, poolPromise } = require('../config/db');

// ==================== 课程介绍相关 ====================

// 获取所有课程介绍列表（支持学年学期筛选）
exports.getCourseList = async (xn, xq) => {
  try {
    const pool = await poolPromise;
    let query = `
      SELECT k.kcjsid, k.kcdm, k.kcmc, k.jsdm, k.xn, k.xq, k.gxsj, j.jsxm, j.dwmc 
      FROM JW_KCJS k 
      LEFT JOIN JW_JSXX j ON k.jsdm = j.jsdm 
      WHERE 1=1
    `;
    const request = pool.request();
    
    if (xn) {
      query += ' AND xn = @xn';
      request.input('xn', sql.NVarChar, xn);
    }
    if (xq) {
      query += ' AND xq = @xq';
      request.input('xq', sql.NVarChar, xq);
    }
    
    query += ' ORDER BY kcmc';
    const result = await request.query(query);
    return result.recordset;
  } catch (err) {
    throw err;
  }
};

// 根据课程代码获取课程介绍（支持学年学期筛选）
exports.getCourseByCode = async (kcdm, xn, xq) => {
  try {
    const pool = await poolPromise;
    let query = `
      SELECT k.*, j.jsxm, j.dwmc 
      FROM JW_KCJS k 
      LEFT JOIN JW_JSXX j ON k.jsdm = j.jsdm 
      WHERE k.kcdm = @kcdm
    `;
    const request = pool.request();
    request.input('kcdm', sql.NVarChar, kcdm);
    
    if (xn) {
      query += ' AND k.xn = @xn';
      request.input('xn', sql.NVarChar, xn);
    }
    if (xq) {
      query += ' AND k.xq = @xq';
      request.input('xq', sql.NVarChar, xq);
    }
    
    const result = await request.query(query);
    return result.recordset[0];
  } catch (err) {
    throw err;
  }
};

// 根据教师代码获取其教授的课程（支持学年学期筛选）
exports.getCoursesByTeacher = async (jsdm, xn, xq) => {
  try {
    const pool = await poolPromise;
    let query = 'SELECT * FROM JW_KCJS WHERE jsdm = @jsdm';
    const request = pool.request();
    request.input('jsdm', sql.NVarChar, jsdm);
    
    if (xn) {
      query += ' AND xn = @xn';
      request.input('xn', sql.NVarChar, xn);
    }
    if (xq) {
      query += ' AND xq = @xq';
      request.input('xq', sql.NVarChar, xq);
    }
    
    query += ' ORDER BY kcmc';
    const result = await request.query(query);
    return result.recordset;
  } catch (err) {
    throw err;
  }
};

// 更新课程介绍（包含学年学期）
exports.updateCourse = async (kcdm, data) => {
  try {
    const pool = await poolPromise;
    let query = `
      UPDATE JW_KCJS 
      SET kcjj = @kcjj, zjap = @zjap, xxyq = @xxyq, 
          zyyq = @zyyq, yxzy = @yxzy, kczy = @kczy, xlzc = @xlzc,
          gxsj = GETDATE()
    `;
    const request = pool.request();
    request.input('kcdm', sql.NVarChar, kcdm);
    request.input('kcjj', sql.NText, data.kcjj);
    request.input('zjap', sql.NText, data.zjap);
    request.input('xxyq', sql.NText, data.xxyq);
    request.input('zyyq', sql.NText, data.zyyq);
    request.input('yxzy', sql.NVarChar, data.yxzy);
    request.input('kczy', sql.NText, data.kczy);
    request.input('xlzc', sql.NText, data.xlzc);
    
    if (data.xn) {
      query += ', xn = @xn';
      request.input('xn', sql.NVarChar, data.xn);
    }
    if (data.xq) {
      query += ', xq = @xq';
      request.input('xq', sql.NVarChar, data.xq);
    }
    
    query += ' WHERE kcdm = @kcdm';
    await request.query(query);
    return true;
  } catch (err) {
    throw err;
  }
};

// ==================== 教师信息相关 ====================

// 获取教师详细信息
exports.getTeacherDetail = async (jsdm) => {
  try {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('jsdm', sql.NVarChar, jsdm)
      .query(`
        SELECT d.*, j.jsxm, j.dwmc 
        FROM JW_JSXX_DETAIL d 
        LEFT JOIN JW_JSXX j ON d.jsdm = j.jsdm 
        WHERE d.jsdm = @jsdm
      `);
    return result.recordset[0];
  } catch (err) {
    throw err;
  }
};

// 更新教师详细信息
exports.updateTeacherDetail = async (jsdm, data) => {
  try {
    const pool = await poolPromise;
    await pool.request()
      .input('jsdm', sql.NVarChar, jsdm)
      .input('yjfx', sql.NText, data.yjfx)
      .input('skkc', sql.NText, data.skkc)
      .input('bgsj', sql.NVarChar, data.bgsj)
      .input('lxdh', sql.NVarChar, data.lxdh)
      .input('email', sql.NVarChar, data.email)
      .input('bgdd', sql.NVarChar, data.bgdd)
      .input('grjj', sql.NText, data.grjj)
      .query(`
        UPDATE JW_JSXX_DETAIL 
        SET yjfx = @yjfx, skkc = @skkc, bgsj = @bgsj, 
            lxdh = @lxdh, email = @email, bgdd = @bgdd, grjj = @grjj,
            gxsj = GETDATE()
        WHERE jsdm = @jsdm
      `);
    return true;
  } catch (err) {
    throw err;
  }
};

// ==================== 教师日程相关 ====================

// 获取教师日程（支持学年学期筛选）
exports.getTeacherSchedule = async (jsdm, xn, xq) => {
  try {
    const pool = await poolPromise;
    let query = 'SELECT * FROM JW_JSRC WHERE jsdm = @jsdm';
    const request = pool.request();
    request.input('jsdm', sql.NVarChar, jsdm);
    
    if (xn) {
      query += ' AND xn = @xn';
      request.input('xn', sql.NVarChar, xn);
    }
    if (xq) {
      query += ' AND xq = @xq';
      request.input('xq', sql.NVarChar, xq);
    }
    
    query += ' ORDER BY rq, sj';
    const result = await request.query(query);
    return result.recordset;
  } catch (err) {
    throw err;
  }
};

// 添加日程（包含学年学期）
exports.addSchedule = async (jsdm, data) => {
  try {
    const pool = await poolPromise;
    let query = `
      INSERT INTO JW_JSRC (jsdm, rq, sj, nr, lx, zt, xn, xq)
      VALUES (@jsdm, @rq, @sj, @nr, @lx, @zt, @xn, @xq);
      SELECT SCOPE_IDENTITY() as rcid;
    `;
    const request = pool.request();
    request.input('jsdm', sql.NVarChar, jsdm);
    request.input('rq', sql.Date, data.rq);
    request.input('sj', sql.NVarChar, data.sj || '');
    request.input('nr', sql.NVarChar, data.nr);
    request.input('lx', sql.NVarChar, data.lx || '其他');
    request.input('zt', sql.NVarChar, data.zt || '正常');
    request.input('xn', sql.NVarChar, data.xn || '');
    request.input('xq', sql.NVarChar, data.xq || '');
    
    const result = await request.query(query);
    return result.recordset[0].rcid;
  } catch (err) {
    throw err;
  }
};

// 更新日程（包含学年学期）
exports.updateSchedule = async (rcid, jsdm, data) => {
  try {
    const pool = await poolPromise;
    let query = `
      UPDATE JW_JSRC 
      SET rq = @rq, sj = @sj, nr = @nr, lx = @lx, zt = @zt
    `;
    const request = pool.request();
    request.input('rcid', sql.BigInt, rcid);
    request.input('jsdm', sql.NVarChar, jsdm);
    request.input('rq', sql.Date, data.rq);
    request.input('sj', sql.NVarChar, data.sj || '');
    request.input('nr', sql.NVarChar, data.nr);
    request.input('lx', sql.NVarChar, data.lx || '其他');
    request.input('zt', sql.NVarChar, data.zt || '正常');
    
    if (data.xn !== undefined) {
      query += ', xn = @xn';
      request.input('xn', sql.NVarChar, data.xn);
    }
    if (data.xq !== undefined) {
      query += ', xq = @xq';
      request.input('xq', sql.NVarChar, data.xq);
    }
    
    query += ' WHERE rcid = @rcid AND jsdm = @jsdm';
    await request.query(query);
    return true;
  } catch (err) {
    throw err;
  }
};

// 删除日程
exports.deleteSchedule = async (rcid, jsdm) => {
  try {
    const pool = await poolPromise;
    await pool.request()
      .input('rcid', sql.BigInt, rcid)
      .input('jsdm', sql.NVarChar, jsdm)
      .query('DELETE FROM JW_JSRC WHERE rcid = @rcid AND jsdm = @jsdm');
    return true;
  } catch (err) {
    throw err;
  }
};