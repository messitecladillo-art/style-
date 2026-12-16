# 安全策略

## 支持的版本

| 版本 | 支持 |
| --- | --- |
| 0.8.x | ✅ |
| < 0.8 | ❌ |

## 这个项目的安全面

本项目是**纯静态站点**：无后端、无数据库、无用户账户、无服务端渲染。

- 不收集、不上传任何用户数据；收藏、笔记、对比选择、主题偏好全部存在浏览器本地 `localStorage`
- 不发起任何外部网络请求（字体、图标、脚本全部内联或本地）
- 因此不存在服务端注入、认证绕过、会话劫持这类风险

仍然值得报告的问题：

- **XSS**：条目数据或 URL 参数被当作 HTML 插入 DOM（站内所有动态内容都应经过 `A.util.esc`）
- **原型污染 / 逻辑绕过**：URL 参数构造出非法状态或绕过校验
- **依赖链问题**：`tools/` 下的 Node 脚本（抓图、校验）若引入恶意依赖
- **图片授权风险**：发现某张图的授权标注与实际不符（这属于合规问题，同样请报告）

## 报告方式

**请不要直接开公开 issue。**

1. 优先用 GitHub 的 [Private vulnerability reporting](https://docs.github.com/code-security/security-advisories/guidance-on-reporting-and-writing-information-about-vulnerabilities/privately-reporting-a-security-vulnerability)（仓库 Security 标签页 → Report a vulnerability）
2. 或发邮件给维护者（见仓库主页）

请包含：复现步骤、受影响版本、影响范围、可能的修复思路。

## 响应时间

| 阶段 | 时限 |
| --- | --- |
| 确认收到 | 3 个工作日内 |
| 初步评估 | 7 个工作日内 |
| 修复发布 | 严重问题 14 天内，其余随下个版本 |

修复后会在 CHANGELOG 标注，并公开致谢报告者（除非你要求匿名）。

## 部署建议

如果你把这个站点部署到公开环境：

- 用 HTTPS（避免中间人篡改静态资源）
- 配置 `Content-Security-Policy`（本项目不请求外部资源，可以设得很严）
- `localStorage` 里只有用户自己的收藏与笔记，不含敏感信息；但如果你的定制版让用户输入敏感内容，请自行加密
