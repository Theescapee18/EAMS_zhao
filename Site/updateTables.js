const { sql, poolPromise } = require('./config/db');

async function updateTables() {
    try {
        const pool = await poolPromise;
        console.log('正在更新数据库表结构...\n');

        // 1. 更新课程介绍表 JW_KCJS - 添加学年、学期字段
        console.log('1. 更新课程介绍表 JW_KCJS...');
        
        try {
            await pool.request().query(`
                ALTER TABLE [dbo].[JW_KCJS] ADD [xn] NVARCHAR(20) NULL;
            `);
            console.log('  ✓ 添加学年(xn)字段成功');
        } catch (e) {
            if (e.message.includes('already exists') || e.message.includes('列名')) {
                console.log('  - 学年(xn)字段已存在');
            } else throw e;
        }

        try {
            await pool.request().query(`
                ALTER TABLE [dbo].[JW_KCJS] ADD [xq] NVARCHAR(10) NULL;
            `);
            console.log('  ✓ 添加学期(xq)字段成功');
        } catch (e) {
            if (e.message.includes('already exists') || e.message.includes('列名')) {
                console.log('  - 学期(xq)字段已存在');
            } else throw e;
        }

        // 修改优秀作业展示字段类型为更长文本以支持多种文件链接
        try {
            await pool.request().query(`
                ALTER TABLE [dbo].[JW_KCJS] ALTER COLUMN [yxzy] NVARCHAR(MAX) NULL;
            `);
            console.log('  ✓ 修改优秀作业展示(yxzy)字段类型成功');
        } catch (e) {
            console.log('  - 优秀作业展示(yxzy)字段类型无需修改');
        }

        // 2. 更新教师日程表 JW_JSRC - 添加学年、学期字段
        console.log('\n2. 更新教师日程表 JW_JSRC...');

        try {
            await pool.request().query(`
                ALTER TABLE [dbo].[JW_JSRC] ADD [xn] NVARCHAR(20) NULL;
            `);
            console.log('  ✓ 添加学年(xn)字段成功');
        } catch (e) {
            if (e.message.includes('already exists') || e.message.includes('列名')) {
                console.log('  - 学年(xn)字段已存在');
            } else throw e;
        }

        try {
            await pool.request().query(`
                ALTER TABLE [dbo].[JW_JSRC] ADD [xq] NVARCHAR(10) NULL;
            `);
            console.log('  ✓ 添加学期(xq)字段成功');
        } catch (e) {
            if (e.message.includes('already exists') || e.message.includes('列名')) {
                console.log('  - 学期(xq)字段已存在');
            } else throw e;
        }

        console.log('\n========================================');
        console.log('数据库表结构更新完成！');
        console.log('========================================\n');

        // 显示表结构
        console.log('JW_KCJS 表结构:');
        const kcjsColumns = await pool.request().query(`SELECT name, type_name(user_type_id) as type FROM sys.columns WHERE object_id = OBJECT_ID('[dbo].[JW_KCJS]') ORDER BY column_id`);
        kcjsColumns.recordset.forEach(col => {
            console.log(`  - ${col.name} (${col.type})`);
        });

        console.log('\nJW_JSRC 表结构:');
        const jsrcColumns = await pool.request().query(`SELECT name, type_name(user_type_id) as type FROM sys.columns WHERE object_id = OBJECT_ID('[dbo].[JW_JSRC]') ORDER BY column_id`);
        jsrcColumns.recordset.forEach(col => {
            console.log(`  - ${col.name} (${col.type})`);
        });

    } catch (err) {
        console.error('更新失败:', err.message);
    } finally {
        await sql.close();
    }
}

updateTables();