const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const port = 3000;

// 捕获全局崩溃错误并打印
process.on('uncaughtException', err => {
    console.error('运行报错：', err.message);
});

// 托管静态资源（html、ai/noai图片、5.png/6.png）
app.use(express.static(__dirname));

// 接口读取ai、noai文件夹所有图片
app.get("/getImages", (req, res) => {
    try {
        const aiDir = path.join(__dirname, "ai");
        const noaiDir = path.join(__dirname, "noai");
        // 过滤图片格式
        const filterImg = list => list.filter(name => /\.(png|jpg|jpeg|webp)$/i.test(name));
        const aiFiles = filterImg(fs.readdirSync(aiDir));
        const noaiFiles = filterImg(fs.readdirSync(noaiDir));
        res.json({ ai: aiFiles, noai: noaiFiles });
    } catch (err) {
        console.error('读取文件夹失败：', err);
        res.json({ ai: [], noai: [] });
    }
});

app.listen(port, () => {
    console.log(`✅ 服务启动成功，访问地址：http://localhost:${port}/index.html`);
});