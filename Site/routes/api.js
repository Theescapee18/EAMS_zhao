const express = require('express');
const router = express.Router();
const jwController = require('../controllers/jwController');
const auth = require("../models/auth");
const teacherController = require('../controllers/teacherController');
const courseTeacherController = require('../controllers/courseTeacherController');
const { teacherAuthMiddleware } = require('../controllers/teacherController');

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

// ==================== 课程介绍相关接口 ====================
// 公开接口（无需登录）
router.get('/course/list', courseTeacherController.getCourseList);
router.get('/course/detail/:kcdm', courseTeacherController.getCourseDetail);
router.get('/teacher/detail/:jsdm', courseTeacherController.getTeacherDetail);

// 教师私有接口（需要登录）
router.get('/teacher/my/courses', teacherAuthMiddleware, courseTeacherController.getMyCourses);
router.get('/teacher/my/info', teacherAuthMiddleware, courseTeacherController.getMyInfo);
router.put('/teacher/my/info', teacherAuthMiddleware, courseTeacherController.updateMyInfo);
router.put('/course/:kcdm', teacherAuthMiddleware, courseTeacherController.updateCourse);

// ==================== 日程管理相关接口 ====================
router.get('/teacher/schedule', teacherAuthMiddleware, courseTeacherController.getSchedule);
router.post('/teacher/schedule', teacherAuthMiddleware, courseTeacherController.addSchedule);
router.put('/teacher/schedule/:rcid', teacherAuthMiddleware, courseTeacherController.updateSchedule);
router.delete('/teacher/schedule/:rcid', teacherAuthMiddleware, courseTeacherController.deleteSchedule);

module.exports = router;