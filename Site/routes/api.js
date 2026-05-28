const express = require('express');
const router = express.Router();
const jwController = require('../controllers/jwController');
const auth = require("../models/auth");
const teacherController = require('../controllers/teacherController');

router.post("/login",auth.lgoin );

// 学生课表接口、选课名单接口
router.get('/xskb', auth.auth , jwController.getStudentSchedule);
router.get('/kb', jwController.getSchedule);
router.get('/xkmd', jwController.getCourseSelection);


router.post('/kb', jwController.createKb);// 新增
router.put('/kb/:id', jwController.updateKb);// 修改
router.delete('/kb/:id', jwController.deleteKb);// 删除
router.get('/kb/export', jwController.exportExcel); //导出

// 教师相关接口
router.get('/teacher/list', teacherController.getTeacherList);
router.get('/teacher/verify/:jsdm', teacherController.verifyTeacherCode);
router.post('/teacher/register', teacherController.register);
router.post('/teacher/login', teacherController.login);

module.exports = router;

