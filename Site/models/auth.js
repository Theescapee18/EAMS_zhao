const { sql, poolPromise } = require('../config/db');
const jwt = require('jsonwebtoken')

const SECRET = "3ujFYOjMvKRM2dVLdnNw7KmeOMcKttU4"
// 登录认证
exports.lgoin = async (req,res) => {
  try {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('xh', sql.NVarChar, req.body.userid) // 防 SQL 注入
      .input('pwd', sql.NVarChar, req.body.password) // 防 SQL 注入
      .query('SELECT * FROM JW_XSXX WHERE xh = @xh and pwd=@pwd');
    if( result.recordset[0]){
        // 用户存在，生成token
        const userid = result.recordset[0].xh;
        const username = result.recordset[0].xm;
        const exp = Math.floor(Date.now() / 1000) + (5 * 60); //有效期
        const token = jwt.sign({ userid,username, }, SECRET)
        res.send({ code: 0 , userid , username , token })
    }else
        res.json({ code: 1 , message: "用户名或密码错误" });
  } catch (err) {
    res.status(500).json({ code: 1 , message: err.message });
  }
};

// 中间件：验证授权
exports.auth = async (req, res, next) => {
  // 获取客户端请求头的token
  if( req.headers.authorization == undefined ) 
    res.json({ code: 1 , message: "登录超时!" });
  else{
    const rawToken = String(req.headers.authorization).split(' ').pop()
    if( rawToken == "null")  
      res.json({ code: 1 , message: "登录超时!" });
    else{
      const tokenData = jwt.verify(rawToken, SECRET)
      //console.log(tokenData)
      // 获取用户id
      req.userid = tokenData.userid;
      req.username = tokenData.username;
      next()
    }
  }
}