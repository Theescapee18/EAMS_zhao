const courseTeacherModel = require('../models/courseTeacherModel');

// ==================== 课程介绍相关 ====================

// 获取课程列表（支持学年学期筛选）
exports.getCourseList = async (req, res) => {
  try {
    const { xn, xq } = req.query;
    const courses = await courseTeacherModel.getCourseList(xn, xq);
    res.json({ code: 0, data: courses });
  } catch (err) {
    res.status(500).json({ code: 1, message: err.message });
  }
};

// 获取课程详情（支持学年学期筛选）
exports.getCourseDetail = async (req, res) => {
  try {
    const { kcdm } = req.params;
    const { xn, xq } = req.query;
    const course = await courseTeacherModel.getCourseByCode(kcdm, xn, xq);
    if (!course) {
      return res.json({ code: 1, message: '课程不存在' });
    }
    res.json({ code: 0, data: course });
  } catch (err) {
    res.status(500).json({ code: 1, message: err.message });
  }
};

// 获取教师的课程列表（支持学年学期筛选）
exports.getMyCourses = async (req, res) => {
  try {
    const jsdm = req.jsdm;
    const { xn, xq } = req.query;
    const courses = await courseTeacherModel.getCoursesByTeacher(jsdm, xn, xq);
    res.json({ code: 0, data: courses });
  } catch (err) {
    res.status(500).json({ code: 1, message: err.message });
  }
};

// 更新课程介绍
exports.updateCourse = async (req, res) => {
  try {
    const { kcdm } = req.params;
    const jsdm = req.jsdm;
    const { xn, xq } = req.body;
    
    // 验证是否是该教师的课程
    const courses = await courseTeacherModel.getCoursesByTeacher(jsdm, xn, xq);
    const isMyCourse = courses.some(c => c.kcdm === kcdm);
    
    if (!isMyCourse) {
      return res.json({ code: 1, message: '无权编辑此课程' });
    }
    
    await courseTeacherModel.updateCourse(kcdm, req.body);
    res.json({ code: 0, message: '更新成功' });
  } catch (err) {
    res.status(500).json({ code: 1, message: err.message });
  }
};

// ==================== 教师信息相关 ====================

// 获取教师详情（不需要学年学期）
exports.getTeacherDetail = async (req, res) => {
  try {
    const { jsdm } = req.params;
    const teacher = await courseTeacherModel.getTeacherDetail(jsdm);
    if (!teacher) {
      return res.json({ code: 1, message: '教师信息不存在' });
    }
    res.json({ code: 0, data: teacher });
  } catch (err) {
    res.status(500).json({ code: 1, message: err.message });
  }
};

// 获取当前教师信息
exports.getMyInfo = async (req, res) => {
  try {
    const jsdm = req.jsdm;
    const teacher = await courseTeacherModel.getTeacherDetail(jsdm);
    if (!teacher) {
      return res.json({ code: 1, message: '教师信息不存在' });
    }
    res.json({ code: 0, data: teacher });
  } catch (err) {
    res.status(500).json({ code: 1, message: err.message });
  }
};

// 更新教师信息
exports.updateMyInfo = async (req, res) => {
  try {
    const jsdm = req.jsdm;
    await courseTeacherModel.updateTeacherDetail(jsdm, req.body);
    res.json({ code: 0, message: '更新成功' });
  } catch (err) {
    res.status(500).json({ code: 1, message: err.message });
  }
};

// ==================== 日程管理相关 ====================

// 获取日程（支持学年学期筛选）
exports.getSchedule = async (req, res) => {
  try {
    const jsdm = req.jsdm;
    const { xn, xq } = req.query;
    
    // 如果没有提供学年学期，返回所有日程
    const schedules = await courseTeacherModel.getTeacherSchedule(jsdm, xn, xq);
    res.json({ code: 0, data: schedules });
  } catch (err) {
    res.status(500).json({ code: 1, message: err.message });
  }
};

// 添加日程（支持学年学期）
exports.addSchedule = async (req, res) => {
  try {
    const jsdm = req.jsdm;
    const { rq, sj, nr, lx, zt, xn, xq } = req.body;
    
    if (!rq || !nr) {
      return res.json({ code: 1, message: '日期和内容是必填项' });
    }
    
    const rcid = await courseTeacherModel.addSchedule(jsdm, {
      rq, sj: sj || '', nr, lx: lx || '其他', zt: zt || '忙碌', xn, xq
    });
    
    res.json({ code: 0, message: '添加成功', data: { rcid } });
  } catch (err) {
    res.status(500).json({ code: 1, message: err.message });
  }
};

// 更新日程（支持学年学期）
exports.updateSchedule = async (req, res) => {
  try {
    const { rcid } = req.params;
    const jsdm = req.jsdm;
    const { rq, sj, nr, lx, zt, xn, xq } = req.body;
    
    await courseTeacherModel.updateSchedule(rcid, jsdm, {
      rq, sj, nr, lx, zt, xn, xq
    });
    
    res.json({ code: 0, message: '更新成功' });
  } catch (err) {
    res.status(500).json({ code: 1, message: err.message });
  }
};

// 删除日程
exports.deleteSchedule = async (req, res) => {
  try {
    const { rcid } = req.params;
    const jsdm = req.jsdm;
    
    await courseTeacherModel.deleteSchedule(rcid, jsdm);
    res.json({ code: 0, message: '删除成功' });
  } catch (err) {
    res.status(500).json({ code: 1, message: err.message });
  }
};