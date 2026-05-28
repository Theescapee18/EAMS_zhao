const sql = require('mssql');

// 数据库配置（环境变量更安全，这里演示直接写）
const dbConfig = {
  server: '127.0.0.1', // 服务器地址
  port: 1433,
  database: 'jwgl',
  user: 'sa',
  password: '123456',
  options: {
    encrypt: false, // 本地关闭，Azure 需要开启
    trustServerCertificate: true // 自签名证书信任
  }
};

// 创建全局连接池（只创建一次）
const poolPromise = new sql.ConnectionPool(dbConfig)
  .connect()
  .then(pool => {
    console.log('✅ SQL Server 连接池已创建');
    return pool;
  })
  .catch(err => {
    console.error('❌ 数据库连接失败:', err);
    process.exit(1);
  });

module.exports = { sql, poolPromise };

