const jwModel = require('../models/jwModel');  //MVC
const ExcelJS = require('exceljs');  // 必须加！

// 根据学号 xh 查询学生课表 /api/xskb?xh=...
exports.getStudentSchedule = async (req, res) => {
  try {
    console.log(req.userid)
    const schedule = await jwModel.getScheduleByStudentNo(req.userid);
    res.json({ code: 0, message:"", data: schedule , userid: req.userid ,username:req.username});
  } catch (err) {
    res.status(500).json({ code: 1 , message: err.message });
  }
};

// 根据开课代码 kkdm  查询选课名单 /api/xkmd/202520262002579
exports.getCourseSelection = async (req, res) => {
  try {
    const selection = await jwModel.getCourseSelection(req.query.kkdm);
    res.json({ code: 0, message:"", data: selection });
  } catch (err) {
    res.status(500).json({ code: 1 , message: err.message });
  }
};

// 按bootstrap-table格式返回课表，服务端分页，支持条件组合查询
exports.getSchedule = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 20;
    const offset = parseInt(req.query.offset) || 0;
    const search = {
      xm: req.query.xm || '',
      kcmc: req.query.kcmc || '',
    };
    const data = await jwModel.getCourse(limit, offset, search);
    res.json({ total: data.total, rows: data.rows });
  } catch (err) {
    res.status(500).json({ code: 1 , message: err.message , total: 0, rows: [] });
  }
};

// ====================== 新增 ======================
exports.createKb = async (req, res) => {
  try {
    const { kkdm, kkmc} = req.body;
    //服务器端校验
    if (!kkdm) return res.status(400).json({ msg: '开课代码不能为空' });

    const data = await jwModel.createKb(req.body);
    res.json({ code: 0, message:"" });
  } catch (err) {
    res.json({ code: 1, message: err.message });
  }
};

// ====================== 修改 ======================
exports.updateKb = async (req, res) => {
  try {
    const { kkdm, kkmc} = req.body;
    if (!kkdm) return res.status(400).json({ msg: '开课代码不能为空' });
    const success = await jwModel.updateKb(req.params.id, req.body);
    if (!success) return res.status(404).json({ msg: '修改失败，数据不存在' });
    res.json({ code: 0, message:"" });
  } catch (err) {
    res.json({ code: 1, message: err.message });
  }
};

// ====================== 删除 ======================
exports.deleteKb = async (req, res) => {
  try {
    const success = await jwModel.deleteKb(req.params.id);
    if (!success) return res.json({ code:2 , message: '删除失败，数据不存在' });
    res.json({ code: 0, message:"" });
  } catch (err) {
    res.json({ code: 1, message: err.message });
  }
};


// ====================== 导出Excel ======================
//需要安装导出依赖  npm install exceljs ,本文顶部加 ... require('exceljs')
exports.exportExcel = async (req, res) => {
  try {
    const search = {
      xm: req.query.xm || '',
      kcmc: req.query.kcmc || '',
    };
    const list = await jwModel.getKbAllForExport(search);

    // 创建工作簿
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('课表');
    // 表头
    worksheet.columns = [
      { header: '开课代码', key: 'kkdm', width: 20 },
      { header: '学年', key: 'xn', width: 8 },
      { header: '学期', key: 'xq', width: 8 },
      { header: '课程代码', key: 'kcdm', width: 12 },
      { header: '课程名称', key: 'kcmc', width: 20 },
      { header: '教师代码', key: 'skjsdm', width: 12 },
      { header: '教师姓名', key: 'skjsxm', width: 12 },
      { header: '时间地点', key: 'sjdd', width: 30 },
      { header: '学分', key: 'xf', width: 8 },
      { header: '课程性质', key: 'kcxzmc', width: 12 },
      { header: '开课单位号', key: 'kkdwdm', width: 12 },
      { header: '开课单位', key: 'kkdwmc', width: 15 },
      { header: 'KBID', key: 'kbid', width: 10 }
    ];
    worksheet.addRows(list);
    // 导出文件
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    const fileName = encodeURIComponent("课表.xlsx");// 中文文件名需要先编码
    res.setHeader('Content-Disposition', `attachment; filename*=UTF-8''${fileName}`);
    await workbook.xlsx.write(res);
    res.end();
  } catch (err) {
    res.status(500).json({ msg: '导出失败：' + err.message });
  }
};

