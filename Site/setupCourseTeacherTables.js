const { sql, poolPromise } = require('./config/db');

async function setupTables() {
  try {
    const pool = await poolPromise;
    console.log('正在创建课程介绍和教师信息相关表...\n');

    // 1. 创建课程介绍表
    await pool.request().query(`
      IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[JW_KCJS]') AND type in (N'U'))
      BEGIN
        CREATE TABLE [dbo].[JW_KCJS] (
          [kcjsid] bigint IDENTITY(1,1) NOT NULL,
          [kcdm] varchar(30) NOT NULL,
          [kcmc] varchar(200) NOT NULL,
          [kcjj] text NULL,
          [zjap] text NULL,
          [xxyq] text NULL,
          [zyyq] text NULL,
          [yxzy] text NULL,
          [kczy] text NULL,
          [xlzc] text NULL,
          [jsdm] varchar(100) NOT NULL,
          [gxsj] datetime DEFAULT GETDATE(),
          PRIMARY KEY ([kcjsid])
        )
        PRINT '✓ 课程介绍表 JW_KCJS 创建成功'
      END
      ELSE
      BEGIN
        PRINT '✓ 课程介绍表 JW_KCJS 已存在'
      END
    `);

    // 2. 创建教师详细信息表
    await pool.request().query(`
      IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[JW_JSXX_DETAIL]') AND type in (N'U'))
      BEGIN
        CREATE TABLE [dbo].[JW_JSXX_DETAIL] (
          [jsid] bigint IDENTITY(1,1) NOT NULL,
          [jsdm] varchar(100) NOT NULL,
          [yjfx] text NULL,
          [skkc] text NULL,
          [bgsj] varchar(200) NULL,
          [lxdh] varchar(20) NULL,
          [email] varchar(100) NULL,
          [bgdd] varchar(200) NULL,
          [grjj] text NULL,
          [gxsj] datetime DEFAULT GETDATE(),
          PRIMARY KEY ([jsid]),
          UNIQUE ([jsdm])
        )
        PRINT '✓ 教师详细信息表 JW_JSXX_DETAIL 创建成功'
      END
      ELSE
      BEGIN
        PRINT '✓ 教师详细信息表 JW_JSXX_DETAIL 已存在'
      END
    `);

    // 3. 创建教师日程表
    await pool.request().query(`
      IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[JW_JSRC]') AND type in (N'U'))
      BEGIN
        CREATE TABLE [dbo].[JW_JSRC] (
          [rcid] bigint IDENTITY(1,1) NOT NULL,
          [jsdm] varchar(100) NOT NULL,
          [rq] date NOT NULL,
          [sj] varchar(50) NULL,
          [nr] varchar(500) NOT NULL,
          [lx] varchar(20) DEFAULT '其他',
          [zt] varchar(10) DEFAULT '忙碌',
          [cjsj] datetime DEFAULT GETDATE(),
          PRIMARY KEY ([rcid])
        )
        PRINT '✓ 教师日程表 JW_JSRC 创建成功'
      END
      ELSE
      BEGIN
        PRINT '✓ 教师日程表 JW_JSRC 已存在'
      END
    `);

    // 4. 从现有课程数据初始化课程介绍表
    console.log('\n正在从课表数据初始化课程介绍表...');
    const coursesResult = await pool.request().query(`
      SELECT DISTINCT kcdm, kcmc, skjsdm as jsdm
      FROM JW_KB
      WHERE kcdm IS NOT NULL AND kcdm != ''
        AND kcmc IS NOT NULL AND kcmc != ''
    `);

    let courseCount = 0;
    for (const course of coursesResult.recordset) {
      try {
        const checkResult = await pool.request()
          .input('kcdm', sql.NVarChar, course.kcdm)
          .query('SELECT kcjsid FROM JW_KCJS WHERE kcdm = @kcdm');

        if (checkResult.recordset.length === 0) {
          await pool.request()
            .input('kcdm', sql.NVarChar, course.kcdm)
            .input('kcmc', sql.NVarChar, course.kcmc)
            .input('jsdm', sql.NVarChar, course.jsdm)
            .query(`
              INSERT INTO JW_KCJS (kcdm, kcmc, jsdm, kcjj)
              VALUES (@kcdm, @kcmc, @jsdm, '暂无课程简介')
            `);
          courseCount++;
        }
      } catch (err) {
        console.log(`  跳过课程: ${course.kcmc} - ${err.message}`);
      }
    }
    console.log(`  ✓ 新增 ${courseCount} 门课程介绍记录`);

    // 5. 从现有教师数据初始化教师详细信息表
    console.log('\n正在从教师数据初始化详细信息表...');
    const teachersResult = await pool.request().query(`
      SELECT jsdm, jsxm FROM JW_JSXX
    `);

    let teacherCount = 0;
    for (const teacher of teachersResult.recordset) {
      try {
        const checkResult = await pool.request()
          .input('jsdm', sql.NVarChar, teacher.jsdm)
          .query('SELECT jsid FROM JW_JSXX_DETAIL WHERE jsdm = @jsdm');

        if (checkResult.recordset.length === 0) {
          await pool.request()
            .input('jsdm', sql.NVarChar, teacher.jsdm)
            .query(`
              INSERT INTO JW_JSXX_DETAIL (jsdm, yjfx, skkc, grjj)
              VALUES (@jsdm, '暂无研究方向', '暂无授课信息', '暂无个人简介')
            `);
          teacherCount++;
        }
      } catch (err) {
        console.log(`  跳过教师: ${teacher.jsxm} - ${err.message}`);
      }
    }
    console.log(`  ✓ 新增 ${teacherCount} 位教师详细信息`);

    console.log('\n✅ 所有表创建完成！');
    await pool.close();
    process.exit(0);

  } catch (err) {
    console.error('❌ 错误:', err.message);
    process.exit(1);
  }
}

setupTables();
