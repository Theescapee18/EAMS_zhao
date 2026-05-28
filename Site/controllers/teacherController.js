const teacherAuth = require('../models/teacherAuth');
const jwt = require('jsonwebtoken');

const SECRET = "3ujFYOjMvKRM2dVLdnNw7KmeOMcKttU4";

exports.getTeacherList = async (req, res) => {
  try {
    const teachers = await teacherAuth.getTeacherList();
    res.json({ code: 0, data: teachers });
  } catch (err) {
    res.status(500).json({ code: 1, message: err.message });
  }
};

exports.verifyTeacherCode = async (req, res) => {
  try {
    const { jsdm } = req.params;
    const teacher = await teacherAuth.getTeacherByCode(jsdm);
    
    if (!teacher) {
      return res.json({ code: 1, message: '教师代码不存在' });
    }
    
    const account = await teacherAuth.checkTeacherAccount(jsdm);
    
    if (account) {
      return res.json({ code: 2, message: '该教师已注册账号' });
    }
    
    res.json({ code: 0, data: teacher });
  } catch (err) {
    res.status(500).json({ code: 1, message: err.message });
  }
};

exports.register = async (req, res) => {
  try {
    const { jsdm, jsxm, password, confirmPassword } = req.body;
    
    if (!jsdm || !jsxm || !password || !confirmPassword) {
      return res.json({ code: 1, message: '请填写完整信息' });
    }
    
    if (password !== confirmPassword) {
      return res.json({ code: 1, message: '两次密码输入不一致' });
    }
    
    if (password.length < 6) {
      return res.json({ code: 1, message: '密码长度至少6位' });
    }
    
    const teacher = await teacherAuth.getTeacherByCode(jsdm);
    
    if (!teacher) {
      return res.json({ code: 1, message: '教师代码不存在' });
    }
    
    if (teacher.jsxm !== jsxm) {
      return res.json({ code: 1, message: '教师姓名与代码不匹配' });
    }
    
    const existingAccount = await teacherAuth.checkTeacherAccount(jsdm);
    
    if (existingAccount) {
      return res.json({ code: 1, message: '该教师已注册账号' });
    }
    
    await teacherAuth.registerTeacher(jsdm, jsxm, password);
    
    res.json({ code: 0, message: '注册成功' });
  } catch (err) {
    res.status(500).json({ code: 1, message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { jsdm, password } = req.body;
    
    if (!jsdm || !password) {
      return res.json({ code: 1, message: '请填写教师代码和密码' });
    }
    
    const account = await teacherAuth.teacherLogin(jsdm, password);
    
    if (!account) {
      return res.json({ code: 1, message: '教师代码或密码错误' });
    }
    
    const teacher = await teacherAuth.getTeacherByCode(jsdm);
    
    const exp = Math.floor(Date.now() / 1000) + (5 * 60);
    const token = jwt.sign({ jsdm, jsxm: account.jsxm, role: 'teacher' }, SECRET);
    
    res.json({ 
      code: 0, 
      jsdm, 
      jsxm: account.jsxm, 
      dwmc: teacher ? teacher.dwmc : '',
      token 
    });
  } catch (err) {
    res.status(500).json({ code: 1, message: err.message });
  }
};

exports.teacherAuthMiddleware = async (req, res, next) => {
  if (req.headers.authorization == undefined) {
    return res.json({ code: 1, message: '登录超时!' });
  }
  
  const rawToken = String(req.headers.authorization).split(' ').pop();
  
  if (rawToken == 'null') {
    return res.json({ code: 1, message: '登录超时!' });
  }
  
  try {
    const tokenData = jwt.verify(rawToken, SECRET);
    
    if (tokenData.role !== 'teacher') {
      return res.json({ code: 1, message: '权限不足!' });
    }
    
    req.jsdm = tokenData.jsdm;
    req.jsxm = tokenData.jsxm;
    req.role = tokenData.role;
    next();
  } catch (err) {
    res.json({ code: 1, message: '登录超时!' });
  }
};