# jzweb 静态网站说明

## 项目地址

- GitHub 仓库：https://github.com/chencen2000/jzweb
- 在线网页：https://chencen2000.github.io/jzweb/

## 项目概况

本项目是从原 WordPress/Flywheel 网站导出的静态版本。仓库包含 HTML 页面、Divi 主题和部分插件资源，以及 `wp-content/uploads` 中的图片。页面可以由 GitHub Pages 直接托管，但仓库本身不运行 WordPress、PHP 或数据库。

页面入口是根目录的 `index.html`；其他页面以目录形式保存，例如 `contact/index.html`。目前共有 24 个静态 HTML 页面。主页展示 Jean Zhu 的简介、服务范围、社区、客户评价、视频和联系信息，样式与交互分别位于 `newpage/newpage.css` 和 `newpage/newpage.js`。旧的 `newpage/` 地址会跳转到主页。`static-site.css` 是原静态导出页面共用的样式。

## 显示异常分析

原页面由 Divi 页面构建器生成，HTML 会引用 `wp-content/et-cache/` 下的页面专属 CSS。该缓存目录没有包含在当前仓库中，因此这些样式请求会失败。HTML 中的回退逻辑又会请求 WordPress 动态接口；GitHub Pages 不提供 PHP/WordPress 运行环境，无法生成这些样式。结果是页面内容仍在，但布局容易错位并出现大块空白。

当前通过 `static-site.css` 提供静态布局样式，不依赖 WordPress 生成缓存文件。后续修改页面外观时，可优先从该文件调整。

## 静态托管限制

以下功能需要单独迁移或接入第三方服务，不能仅靠 GitHub Pages 还原 WordPress 后端：

- WordPress 搜索、文章/API 查询、后台及 Ajax 接口。
- 依赖 WordPress 提交处理的联系表单或其他表单。
- 使用 `?page_id=...` 等 WordPress 查询参数的旧链接。

修改页面时建议检查这些链接和功能，避免静态网页显示正常但点击后无法使用。

## 本地预览

在仓库根目录运行：

```powershell
python -m http.server 8765
```

然后打开 http://localhost:8765/ 查看首页。修改尚未推送到 GitHub 前，只会影响本地文件；在线版本需在提交并推送后更新。
