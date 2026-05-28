const { sql, poolPromise } = require('./config/db');

async function setupTeacherTables() {
  try {
    const pool = await poolPromise;
    console.log('正在重置教师相关表...\n');

    await pool.request().query(`
      IF EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[JW_JSZH]') AND type in (N'U'))
      BEGIN
        DROP TABLE [dbo].[JW_JSZH]
        PRINT '✓ 删除教师账号表 JW_JSZH'
      END
    `);

    await pool.request().query(`
      IF EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[JW_JSXX]') AND type in (N'U'))
      BEGIN
        DROP TABLE [dbo].[JW_JSXX]
        PRINT '✓ 删除教师信息表 JW_JSXX'
      END
    `);

    await pool.request().query(`
      CREATE TABLE [dbo].[JW_JSXX] (
        [jsdm] varchar(100) NOT NULL,
        [jsxm] varchar(200) NOT NULL,
        [xb] varchar(10) NULL,
        [xl] varchar(50) NULL,
        [zc] varchar(50) NULL,
        [lxdh] varchar(20) NULL,
        [dwdm] varchar(50) NULL,
        [dwmc] varchar(200) NULL,
        [zcsj] datetime NULL,
        [zt] varchar(10) DEFAULT '在职',
        [jsid] bigint IDENTITY(1,1) NOT NULL,
        PRIMARY KEY ([jsdm])
      )
      PRINT '✓ 教师信息表 JW_JSXX 创建成功'
    `);

    await pool.request().query(`
      CREATE TABLE [dbo].[JW_JSZH] (
        [jsdm] varchar(100) NOT NULL,
        [jsxm] varchar(200) NOT NULL,
        [password] varchar(255) NOT NULL,
        [zcsj] datetime DEFAULT GETDATE(),
        [lgsj] datetime NULL,
        [zt] varchar(10) DEFAULT '正常',
        [zhid] bigint IDENTITY(1,1) NOT NULL,
        PRIMARY KEY ([jsdm]),
        FOREIGN KEY ([jsdm]) REFERENCES [dbo].[JW_JSXX]([jsdm])
      )
      PRINT '✓ 教师账号表 JW_JSZH 创建成功'
    `);

    console.log('\n正在从课表表中提取教师数据...\n');

    const teachersResult = await pool.request().query(`
      SELECT DISTINCT 
        skjsdm as jsdm,
        skjsxm as jsxm,
        kkdwdm as dwdm,
        kkdwmc as dwmc
      FROM JW_KB 
      WHERE skjsdm IS NOT NULL 
        AND skjsdm != ''
        AND skjsxm IS NOT NULL
        AND skjsxm != ''
      ORDER BY skjsxm
    `);

    const teachers = teachersResult.recordset;
    console.log(`找到 ${teachers.length} 位教师\n`);

    let insertedCount = 0;
    let errorCount = 0;

    for (const teacher of teachers) {
      try {
        await pool.request()
          .input('jsdm', sql.NVarChar, teacher.jsdm)
          .input('jsxm', sql.NVarChar, teacher.jsxm)
          .input('dwdm', sql.NVarChar, teacher.dwdm || '')
          .input('dwmc', sql.NVarChar, teacher.dwmc || '')
          .query(`
            INSERT INTO JW_JSXX (jsdm, jsxm, dwdm, dwmc, zt)
            VALUES (@jsdm, @jsxm, @dwdm, @dwmc, '在职')
          `);
        insertedCount++;
        console.log(`✓ 新增教师: ${teacher.jsxm} (${teacher.jsdm})`);
      } catch (err) {
        errorCount++;
        console.log(`✗ 跳过教师: ${teacher.jsxm} (${teacher.jsdm}) - ${err.message}`);
      }
    }

    console.log(`\n数据导入完成:`);
    console.log(`  - 新增教师: ${insertedCount} 人`);
    console.log(`  - 跳过教师: ${errorCount} 人`);

    const totalResult = await pool.request().query('SELECT COUNT(*) as count FROM JW_JSXX');
    console.log(`  - 教师总数: ${totalResult.recordset[0].count} 人`);

    console.log('\n✅ 教师表设置完成！');

    await pool.close();
    process.exit(0);

  } catch (err) {
    console.error('❌ 错误:', err.message);
    process.exit(1);
  }
}

setupTeacherTables();