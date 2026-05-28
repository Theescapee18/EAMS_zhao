const { sql, poolPromise } = require('./config/db');
const fs = require('fs');

async function getAllTablesAndColumns() {
  try {
    const pool = await poolPromise;
    console.log('正在读取数据库结构...\n');

    const dbStructure = {
      database: 'jwgl',
      tables: [],
      views: []
    };

    const tablesResult = await pool.request().query(`
      SELECT 
        TABLE_SCHEMA,
        TABLE_NAME,
        TABLE_TYPE
      FROM INFORMATION_SCHEMA.TABLES
      WHERE TABLE_TYPE = 'BASE TABLE'
      ORDER BY TABLE_SCHEMA, TABLE_NAME
    `);

    const tables = tablesResult.recordset;
    console.log(`共找到 ${tables.length} 个数据表\n`);

    for (const table of tables) {
      const columnsResult = await pool.request()
        .input('tableName', sql.NVarChar, table.TABLE_NAME)
        .input('tableSchema', sql.NVarChar, table.TABLE_SCHEMA)
        .query(`
          SELECT 
            COLUMN_NAME,
            DATA_TYPE,
            CHARACTER_MAXIMUM_LENGTH,
            IS_NULLABLE,
            COLUMN_DEFAULT,
            ORDINAL_POSITION
          FROM INFORMATION_SCHEMA.COLUMNS
          WHERE TABLE_NAME = @tableName 
            AND TABLE_SCHEMA = @tableSchema
          ORDER BY ORDINAL_POSITION
        `);

      dbStructure.tables.push({
        schema: table.TABLE_SCHEMA,
        name: table.TABLE_NAME,
        columns: columnsResult.recordset.map(col => ({
          name: col.COLUMN_NAME,
          type: col.DATA_TYPE,
          length: col.CHARACTER_MAXIMUM_LENGTH,
          nullable: col.IS_NULLABLE === 'YES',
          default: col.COLUMN_DEFAULT,
          position: col.ORDINAL_POSITION
        }))
      });
    }

    const viewsResult = await pool.request().query(`
      SELECT 
        TABLE_SCHEMA,
        TABLE_NAME
      FROM INFORMATION_SCHEMA.VIEWS
      ORDER BY TABLE_SCHEMA, TABLE_NAME
    `);

    const views = viewsResult.recordset;
    console.log(`共找到 ${views.length} 个视图\n`);

    for (const view of views) {
      const viewColumnsResult = await pool.request()
        .input('viewName', sql.NVarChar, view.TABLE_NAME)
        .input('viewSchema', sql.NVarChar, view.TABLE_SCHEMA)
        .query(`
          SELECT 
            COLUMN_NAME,
            DATA_TYPE,
            CHARACTER_MAXIMUM_LENGTH
          FROM INFORMATION_SCHEMA.COLUMNS
          WHERE TABLE_NAME = @viewName 
            AND TABLE_SCHEMA = @viewSchema
          ORDER BY ORDINAL_POSITION
        `);

      dbStructure.views.push({
        schema: view.TABLE_SCHEMA,
        name: view.TABLE_NAME,
        columns: viewColumnsResult.recordset.map(col => ({
          name: col.COLUMN_NAME,
          type: col.DATA_TYPE,
          length: col.CHARACTER_MAXIMUM_LENGTH
        }))
      });
    }

    fs.writeFileSync('database_structure.json', JSON.stringify(dbStructure, null, 2), 'utf8');
    console.log('数据库结构已保存到 database_structure.json');

    generateMarkdownDoc(dbStructure);

    await pool.close();
    process.exit(0);

  } catch (err) {
    console.error('错误:', err.message);
    process.exit(1);
  }
}

function generateMarkdownDoc(dbStructure) {
  let md = `# 教务管理系统数据库结构文档\n\n`;
  md += `**数据库名称**: ${dbStructure.database}\n\n`;
  md += `**生成时间**: ${new Date().toLocaleString('zh-CN')}\n\n`;

  md += `## 📊 数据表清单 (${dbStructure.tables.length}个表)\n\n`;

  dbStructure.tables.forEach(table => {
    md += `### \`${table.name}\`\n\n`;
    md += `| 序号 | 字段名 | 数据类型 | 长度 | 可空 | 默认值 |\n`;
    md += `|------|--------|----------|------|------|--------|\n`;

    table.columns.forEach(col => {
      const length = col.length ? (col.length === -1 ? 'MAX' : col.length) : '-';
      const nullable = col.nullable ? '✓' : '✗';
      const defaultVal = col.default || '-';

      md += `| ${col.position} | \`${col.name}\` | ${col.type} | ${length} | ${nullable} | ${defaultVal} |\n`;
    });
    md += `\n`;
  });

  md += `## 🔍 视图清单 (${dbStructure.views.length}个视图)\n\n`;

  dbStructure.views.forEach(view => {
    md += `### \`${view.name}\`\n\n`;
    md += `| 字段名 | 数据类型 | 长度 |\n`;
    md += `|--------|----------|------|\n`;

    view.columns.forEach(col => {
      const length = col.length ? (col.length === -1 ? 'MAX' : col.length) : '-';
      md += `| \`${col.name}\` | ${col.type} | ${length} |\n`;
    });
    md += `\n`;
  });

  fs.writeFileSync('database_structure.md', md, 'utf8');
  console.log('数据库结构文档已保存到 database_structure.md');
}

getAllTablesAndColumns();