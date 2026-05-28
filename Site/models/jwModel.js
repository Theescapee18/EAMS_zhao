const { sql, poolPromise } = require('../config/db');

// 根据学号 xh 获取学生课表
exports.getScheduleByStudentNo = async (xh) => {
  try {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('xh', sql.NVarChar, xh) // 防 SQL 注入
      .input('xn', sql.Numeric, 2025) // 防 SQL 注入
      .query('SELECT * FROM V_JW_XSKB WHERE xh = @xh and xn=@xn');
    return result.recordset;
  } catch (err) {
    throw err;
  }
};

// 根据开课代码 kkdm 获取教学班选课学生
exports.getCourseSelection = async (kkdm) => {
  try {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('kkdm', sql.NVarChar, kkdm) // 防 SQL 注入
      .query('SELECT * FROM V_JW_XSKB WHERE kkdm = @kkdm order by xh');
    return result.recordset;
  } catch (err) {
    throw err;
  }
};

// 基于boostrap-table分页查询
exports.getCourse = async (pageSize, offset, search = {}) => {
  const pool = await poolPromise;
  const { xm,kcmc } = search;

  let whereSql = ' WHERE 1=1 ';
  const request = pool.request();

  // 条件拼接
  if (xm) {
    whereSql += " AND (skjsxm LIKE '%' + @xm + '%' or skjsdm like '%' + @xm + '%') ";
    request.input('xm', sql.NVarChar, xm);
  }
  if (kcmc) {
    whereSql += " AND kcmc LIKE '%' + @kcmc + '%' ";
    request.input('kcmc', sql.NVarChar, kcmc);
  }
  
  //1. 总条数
  const countSql = `SELECT COUNT(*) AS total FROM JW_KB ${whereSql}`;
  const countResult = await request.query(countSql);
  const total = countResult.recordset[0].total;

  // 2. SQL Server2008R2 分页：ROW_NUMBER()
  const pageNum = offset / pageSize + 1;
  request.input('pageSize', sql.Int, pageSize);
  request.input('pageNum', sql.Int, pageNum);

  const dataSql = `
    SELECT * FROM (
      SELECT *, ROW_NUMBER() OVER(ORDER BY kbid DESC) AS rn
      FROM JW_KB ${whereSql}
    ) t
    WHERE rn BETWEEN (@pageNum - 1) * @pageSize + 1 AND @pageNum * @pageSize
  `;
  const result = await request.query(dataSql);
  return { total, rows: result.recordset };
};


// 新增 
exports.createKb = async (data) => {
  const pool = await poolPromise;
  await pool.request()
    .input('kkdm', sql.NVarChar, data.kkdm)
    .input('kcmc', sql.NVarChar, data.kcmc)
    .query(`
      INSERT INTO JW_KB(
        kkdm,kcmc
      ) VALUES (
        @kkdm,@kcmc
      )
    `);
  return true;
};

// 修改
exports.updateKb = async (kbid, data) => {
  const pool = await poolPromise;
  const res = await pool.request()
    .input('kbid', sql.NVarChar, kbid)
    .input('kkdm', sql.NVarChar, data.kkdm)
    .input('kcmc', sql.NVarChar, data.kcmc)
    .query(`UPDATE JW_KB SET kkdm=@kkdm,kcmc=@kcmc
      WHERE kbid=@kbid
      `);
  return res.rowsAffected[0] > 0;
};

// 删除
exports.deleteKb = async (kbid) => {
  const pool = await poolPromise;
  const res = await pool.request()
    .input('kbid', sql.NVarChar, kbid)
    .query('DELETE FROM JW_KB WHERE kbid = @kbid');
  return res.rowsAffected[0] > 0;
};

// 导出Excel：按条件查询全部数据
exports.getKbAllForExport = async (search = {}) => {
  const pool = await poolPromise;
  const { xm, kcmc } = search;

  let whereSql = ' WHERE 1=1 ';
  const request = pool.request();

  if (xm) {
    whereSql += " AND (skjsxm LIKE '%' + @xm + '%' or skjsdm like '%' + @xm + '%') ";
    request.input('xm', sql.NVarChar, xm);
  }
  if (kcmc) {
    whereSql += " AND kcmc LIKE '%' + @kcmc + '%' ";
    request.input('kcmc', sql.NVarChar, kcmc);
  }
  
  const sqlStr = `SELECT * FROM JW_KB ${whereSql} ORDER BY kcmc`;
  const result = await request.query(sqlStr);
  return result.recordset;
};