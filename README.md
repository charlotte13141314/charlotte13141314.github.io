# 熊睿 · 个人荣誉与学术档案网页

本目录 (`D:\获奖精选\website\`) 是一个**零外部依赖、可直接部署或离线浏览**的个人静态网页，完整收录并呈现了您精选的 **27 项**获奖证书、权威认证与校级荣誉（基于 `D:\获奖精选\` 并在 `D:\获奖总\` 中补录「四川大学 2026 届本科优秀毕业生」「单项一等奖学金」）。

## 1. 本地预览方式

- **最简单方式**：直接双击打开 `index.html` 即可（页面采用经典 `<script src="./data.js">` 加载数据，**完全兼容 `file://` 离线协议**，不依赖任何 CDN 或外网字体）。
- **本地服务方式**（可选）：
  ```powershell
  python -m http.server 8000 --directory D:\获奖精选\website
  ```
  然后在浏览器访问 `http://localhost:8000/`。

## 2. 功能亮点

- **SCU 红与档案纸双主题**：默认暖色档案纸浅色主题（四川大学绛红 + 勋章金），右上角一键切换深色模式（自动记住偏好）。
- **核心成就与数据遥测**：动态统计 27 项荣誉分布与年度获奖态势，点击柱状图可直接跳转到对应分类或年份。
- **CCF CSP 进阶可视化**：直观对比第 122 次（300 分，Top 4.02%）与第 124 次（320 分，Top 2.92%）五题得分分布，点击即可查阅成绩单。
- **荣誉档案室**：支持按类别（算法 / AI 与建模 / 权威认证 / 数理 / 校园）、级别筛选、实时关键词检索、排序及「画廊 / 紧凑列表」视图切换。
- **高清灯箱预览**：点击任意证书可查看优化后的高清大图，支持 100% / 150% / 200% 缩放、点击切换放大及键盘 `←` `→` `Esc` 操作。
- **成长轨迹与 A4 打印**：按「硕士阶段 / 本科阶段 / 高中阶段」串联成长脉络；点击右上角「打印清单」可输出整洁的 A4 学术荣誉汇总表。

## 3. 如何个性化修改

所有文字内容、个人信息、教育经历与获奖列表都集中在 **`data.js`** 中，修改保存后刷新页面即可生效：

1. **添加联系方式**：打开 `data.js`，在 `profile.contact` 中填入 `email`、`github` 或 `homepage`，页面会自动渲染对应按钮。
2. **修改简介 / 研究方向**：编辑 `profile.bio`、`profile.tagline` 或 `education`。
3. **新增证书**：
   - 将优化后的图片放到 `certs/full/` 与 `certs/thumbs/`。
   - 在 `data.js` 的 `awards` 数组中仿照现有格式追加一条记录。

## 4. 使用 GitHub Pages 免费上线教程（推荐）

上线后您将获得一个可随时随地访问、也可放到简历里的专属网址：`https://<你的GitHub用户名>.github.io/`。

### 第 1 步：在 GitHub 创建仓库
1. 登录 [GitHub](https://github.com) → 点击右上角 `+` → **New repository**。
2. **Repository name** 填写：`<你的GitHub用户名>.github.io`（例如用户名为 `xiongrui`，就填 `xiongrui.github.io`）。
3. 选择 **Public**，**不要**勾选 README / .gitignore / License，点击 **Create repository**。

### 第 2 步：首次配置 Git 身份（只需做一次）
打开 PowerShell，将下面两行替换为您自己的名字与邮箱：
```powershell
git config --global user.name "你的名字或GitHub用户名"
git config --global user.email "你的GitHub注册邮箱"
```

### 第 3 步：只推送 `website/` 目录到 GitHub
> **安全提醒**：务必进入 `D:\获奖精选\website` 再执行 `git init`，**切勿**在上级目录 `D:\获奖精选\` 或 `D:\获奖总\` 执行，以免把未脱敏原件上传到公开仓库！

```powershell
cd D:\获奖精选\website
git init
git branch -M main
git add .
git commit -m "feat: publish personal honor archive website"
git remote add origin https://github.com/<你的GitHub用户名>/<你的GitHub用户名>.github.io.git
git push -u origin main
```
*(若首次推送提示登录，按弹出窗口完成 GitHub 浏览器授权即可。)*

### 第 4 步：开启 GitHub Pages
1. 打开该仓库的 **Settings** → 左侧 **Pages**。
2. **Source** 选择 **Deploy from a branch**；**Branch** 选择 `main` 与 `/ (root)`，点击 **Save**。
3. 等待约 1～2 分钟，访问 `https://<你的GitHub用户名>.github.io/` 即可打开。

### 以后怎么更新网站？
修改 `data.js` 或添加新证书图片后，只需在 `D:\获奖精选\website` 中运行：
```powershell
cd D:\获奖精选\website
git add .
git commit -m "chore: update awards"
git push
```

> **其他免费托管备选**：也可将 `D:\获奖精选\website\` 文件夹直接拖到 **Cloudflare Pages** / **Vercel** / **Netlify** 部署，无需命令行即可生成 HTTPS 链接。

## 5. 隐私保护说明

- `D:\获奖精选\` 与 `D:\获奖总\` 中的所有原始文件均未被修改或删除。
- 在生成的网页展示副本（`website/certs/`）中，共包含 **27 张** 优化证书图片；其中 4 份含 18 位身份证号的文件已完成**像素级不可逆脱敏**（且已修正 4 张手机竖拍照片的 EXIF 方向，并将全部 6 份 PDF 转换为清晰 JPEG）：
  1. `04-ccf-csp-320.jpg`（CCF CSP 第 124 次成绩单）
  2. `07-ccf-csp-300.jpg`（CCF CSP 第 122 次成绩单）
  3. `10-lanqiao-second.jpg`（第十六届蓝桥杯全国总决赛）
  4. `16-ruankao-se.jpg`（软考中级 · 软件设计师）
