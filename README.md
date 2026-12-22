# jzweb 静态网站说明

## 项目地址

- GitHub 仓库：https://github.com/chencen2000/jzweb
- 在线网页：https://chencen2000.github.io/jzweb/

## 项目概况

本项目是从原 WordPress/Flywheel 网站导出的静态版本。仓库包含 HTML 页面、Divi 主题和部分插件资源，以及 `wp-content/uploads` 中的图片。页面可以由 GitHub Pages 直接托管，但仓库本身不运行 WordPress、PHP 或数据库。

页面入口是根目录的 `index.html`；其他页面以目录形式保存，例如 `contact/index.html`。目前共有 19 个静态 HTML 页面。主页展示 Jean Zhu 的简介、服务范围、社区、客户评价、视频和联系信息，样式与交互分别位于 `newpage/newpage.css` 和 `newpage/newpage.js`。旧的 `newpage/` 地址会跳转到主页。`static-site.css` 是原静态导出页面共用的样式。

## 静态资源版本管理

GitHub Pages 从分支发布时由 Jekyll 将页面中的 `{{ site.github.build_revision }}` 替换为当前部署的 Git 提交号。首页、Home Search 和旧版静态页面中的站内 CSS、JavaScript（包括 config.js）统一使用这个版本号。发布新提交后，访客获取新版 HTML 时会请求新的资源 URL。已有浏览器标签和缓存中的旧 HTML 不会被主动刷新。

新增 HTML 页面时，保留首页开头的三行 Jekyll front matter。新增站内资源时参照以下写法，已有查询参数的链接使用 `&amp;v=` 追加版本。第三方链接以及仓库中缺失的旧 WordPress 资源不参与版本管理。

```html
<link rel="stylesheet" href="newpage/newpage.css?v={{ site.github.build_revision }}">
<script src="config.js?v={{ site.github.build_revision }}" defer></script>
```

本机请使用 `python scripts/preview_idx.py` 预览。脚本会去掉页面头部的构建标记，用 preview 代替版本并禁用本地缓存。直接双击 HTML 或使用普通静态服务器不会处理模板。

## Home Search 后端联调

后端可用时，首页的 Find Your Dream Home 搜索栏通过 GET 将 city、minPrice、maxPrice、beds 和 baths 传到 Home Search，结果页回填条件并自动查询。首页导航的 Home Search 打开 `home-search/`。页面从根目录 [config.js](config.js) 读取 `window.APP_CONFIG.API_BASE_URL`，列表和详情共用此配置。请求使用 `GET /api/listings` 和 `GET /api/listings/{ListingKey}`，支持城市精确匹配、美元总价范围、最低卧室数和卫浴数、排序、分页及详情。现有后端处理城市、最高价和卧室数。指定最低价或卫浴数时，演示页面按每批 100 条读取后端匹配结果，补充过滤后再分页。正式大数据源上线前应将这两个条件移至后端。首页的视频看房筛选和 Featured Listings 保持独立。模拟房源插图来自 idxservice 的 frontend/public/art。

首页加载时用一条房源探测 API（超时 3.5 秒）。公网配置为回环地址时直接使用 Zillow，不访问访客电脑。后端不可用时，首页和 Home Search 的搜索按钮改为 Search Zillow，点击后在新标签打开。社区卡片替换城市，沿用其他筛选。探测尚未完成或站内提交时才断线会在当前标签跳转。直接打开 Home Search 时可修改条件或重试站内查询。正常的零结果不会触发外跳。

外链仅传城市（默认加州）、美元价格上下限、最低卧室和卫浴数。Zillow 的 searchQueryState 参数可能随第三方页面调整，发布前可用 San Ramon 和指定预算核对落地页。短信入口使用 sms:+19258009999。视频筛选仍在 Home tours 区。

1. 保持到 Ubuntu 后端的 SSH 隧道连接，在本机将 18000 转发到服务器的 127.0.0.1:8000。例如 `ssh -N -o ExitOnForwardFailure=yes -L 127.0.0.1:18000:127.0.0.1:8000 USER@SERVER`。若隧道已在运行，可跳过此步。
2. 在项目根目录执行 `python scripts/preview_idx.py`（Python 3.9+）。若要连接本机的开发后端，改用 `python scripts/preview_idx.py --api-port 8000`。
3. 打开 [本地搜索页](http://127.0.0.1:8180/home-search/)。默认模拟数据共 10 条可展示房源。按 Oakland、最高 900000、至少 3 卧查询应显示 DEMO101。Ctrl+C 停止预览。

默认 `API_BASE_URL` 为 `http://127.0.0.1:18000`。本地预览时浏览器通过同源代理查询，脚本从 config.js 读取隧道端口，命令行 --api-port 可覆盖该端口。请使用预览脚本打开本地页面。公开站点禁止访问访客的回环地址。部署前将地址改为支持网站来源 CORS 的 HTTPS API 域名（如 `https://api.jeanzhu.com`），或设为空字符串并在同域配置 /api/ 反向代理。GitHub Pages 本身只提供静态文件。config.js 对访客可见，不要写入任何令牌或密码。联调阶段请勿公开发布模拟房源。

Home Search 以列表响应的 updated 显示最近成功同步时间。即使同步失败，也只显示上次成功的时间。静态页面的更新时间脚本不参与在线查询。

## 显示异常分析

原页面由 Divi 页面构建器生成，HTML 会引用 `wp-content/et-cache/` 下的页面专属 CSS。该缓存目录没有包含在当前仓库中，因此这些样式请求会失败。HTML 中的回退逻辑又会请求 WordPress 动态接口；GitHub Pages 不提供 PHP/WordPress 运行环境，无法生成这些样式。结果是页面内容仍在，但布局容易错位并出现大块空白。

当前通过 `static-site.css` 提供静态布局样式，不依赖 WordPress 生成缓存文件。后续修改页面外观时，可优先从该文件调整。

## 静态托管限制

以下功能需要单独迁移或接入第三方服务，不能仅靠 GitHub Pages 还原 WordPress 后端：

- WordPress 搜索、文章/API 查询、后台及 Ajax 接口。
- 依赖 WordPress 提交处理的表单。联系页目前提供邮件和电话，不提供在线提交。
- 使用 `?page_id=...` 等 WordPress 查询参数的旧链接。

原房源提醒嵌入地址已跳转到 RealScout 首页，提醒页暂时提供联系途径，不表示已开通在线提醒。`sitemap.xml` 列出正式内容页面，新增或移除页面时应同步更新；旧文章、作者和分类归档、默认文章、跳转页及房源详情模板仍是可直接访问的文件，但未列入站点地图。

## Bay East IDX 展示要求

IDX 页面需要清晰展示所属公司和经纪人 CA DRE#、Bay East 指定标识与免责声明，以及每条房源的挂牌经纪人姓名、挂牌公司和电话或邮箱。页面页脚已加入公司/执照披露；静态 IDX 页面展示 Bay East 官方标识和免责声明。新房源详情可从 `newpage/listing-detail-template.html` 复制模板，并将三个 `{{...}}` 字段替换为房源实际数据。

免责声明文案和标识依据 [Bay East IDX Services](https://bayeast.org/idxservices/) 页面。`Data last updated at` 初始保留占位符；`scripts/update_idx_timestamp.py` 可将 IDX 页面及详情模板的时间戳更新为带本地时区的 ISO 8601 时间。同步程序应且只能在房源数据事务成功提交后调用 `python scripts/update_idx_timestamp.py --import-succeeded`；该命令要求显式确认导入成功。仓库当前没有房源入库/同步程序，因此此钩子尚未连接到真实导入流程，也不能在导入失败时调用。当前搜索文案使用 “Home Search” / “Featured Listings”，不使用 “MLS” 作为功能名称。

修改页面时建议检查这些链接和功能，避免静态网页显示正常但点击后无法使用。

## 本地预览

在仓库根目录运行：

```powershell
python -m http.server 8765
```

然后打开 http://localhost:8765/ 查看首页。修改尚未推送到 GitHub 前，只会影响本地文件；在线版本需在提交并推送后更新。
