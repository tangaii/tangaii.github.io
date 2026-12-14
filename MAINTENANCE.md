# Ai Tang 主页维护说明

这是 Jekyll + al-folio 1.x 站点；数据更新会随 `main` 分支的 GitHub Actions 构建并发布到 `gh-pages`。当前修改仍在本地，推送前请先确认内容。页面仅显示已填写的数据；不要上传敏感数据或未经授权的科研细节。

## 日常内容

- **个人资料和联系方式**：编辑 `_data/profile.yml`；在 `links` 中按 `label`、`url` 添加真实链接（邮箱使用 `mailto:`）。照片放入 `assets/img/`，并在资料文件中添加例如 `photo: /assets/img/portrait.jpg`；未填写时不显示。
- **代表性成果**：编辑 `_data/awards.yml`。每项填写 `event`、`track`、`project`；可选 `grade`、`date`、`event_url`、`project_url`、`code`、`certificate`。证书放在 `assets/img/`，如 `certificate: /assets/img/certificate.jpg`；按钮自动出现并打开弹窗。无证书时不填；首页按文件顺序显示全部成果。
- **论文**：在 `_bibliography/papers.bib` 中添加一条真实 BibTeX。标准字段 `title`、`author`、`year`、`journal` 或 `booktitle` 与可选 `status`、`abstract`、`affiliations`、`pdf`、`code`、`project`、`doi`、`supp`、`framework`、`method`、`results`、`visualization` 会用于列表或详情页。首页始终显示 Papers 标题；论文按年份分组，同一年按 BibTeX 文件中的顺序显示，详情及 BibTeX 由 Jekyll Scholar 自动生成。`status` 应清楚写明 Published、Accepted、Preprint 等真实状态；正在研究的工作不应伪装成发表论文。删除一条记录即可移除对应列表和页面。
- **教育和经历**：修改 `_data/education.yml` 和 `_data/experience.yml`。教育经历可填写 `sort_date: "YYYY-MM-DD"` 排序（不要猜测日期）；有日期的按降序排列，未填日期的放在后面。经历可用 `details` 放经确认且可公开的详细文字，整条经历会成为折叠按钮。
- **项目**：在 `_projects/` 新建 Markdown 文件，参考现有两份文件的 front matter 和正文。可用 `title`、`subtitle`、`summary`、`focus`、`order`、`authors`；正文按已公开材料填写 Overview、Methodology、Results 等。如需在首页展示，在 `_data/awards.yml` 对应条目中填写 `project_url`，例如 `/projects/medvera/`；首页不再自动列出全部项目。删除文件前请同步删除关联链接。未公开项目不要放入此目录，即使只想隐藏也不应提交敏感细节。
- **学术服务**：数据可保留在 `_data/services.yml`，本版首页不显示独立服务栏目。
- **动态**：数据可继续保留在 `_news/`，本版首页不显示独立动态栏目。

## 构建与发布

在有 Ruby 3.3、Bundler 和原仓库依赖的环境运行 `bundle install`，随后运行 `bundle exec jekyll build`；本地预览可使用 `bundle exec jekyll serve`。提交前检查 `_site/`、链接和真实材料，确认无误后再提交推送 `main`。部署由 `.github/workflows/deploy.yml` 构建并发布 `gh-pages`；不要手动编辑 `gh-pages`。确认 GitHub Pages 的发布源为 `gh-pages`，Actions 具有写入权限。

**工作流**：部署及站点链接检查保留；部署和相关构建检查使用 Ruby `3.3`。Upgrade contract checks 和 Google Scholar 引用更新改为手动触发，后者需要先配置真实 Scholar 资料。Docker 发布、star history 和上游集成测试有上游仓库条件；Lighthouse 为手动触发。Prettier 检查站点自有内容及相关工作流，CodeQL 仍保留。为避免删除运行时主题和弹窗样式，部署及相关检查不再运行上游 PurgeCSS 步骤。`_layouts/` 为个人站点的明确本地覆盖，上游升级时需检查兼容性及 `bundle exec al-folio upgrade overrides audit`。

## 名称依据

- 重庆邮电大学教师英文主页使用 [Chongqing Key Laboratory of Image Cognition](https://faculty.cqupt.edu.cn/yuanlin/en/index.htm)。
- 重庆人工智能学院[官方学院简介](https://www.cqcai.edu.cn/xygk/xygk.htm)正文使用 Chongqing Academy of Artificial Intelligence，但同页标题使用 College；建议由学院确认对外正式写法。
