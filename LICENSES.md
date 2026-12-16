# 许可说明

本项目由三部分组成，适用**不同**许可。转载、改编或二次分发前请先确认你要用的是哪一部分。

## 1. 代码 — MIT

`index.html`、`assets/js/`、`assets/css/`、`tools/`、`docs/` 下的全部源码与脚本适用 MIT 许可，全文见 [LICENSE](LICENSE)。

你可以自由地使用、修改、分发、商用，只需保留版权声明。

## 2. 数据与文案 — CC BY 4.0

`data/` 下的风格条目数据（年代、地区、摘要、视觉语法、关系、动效配方、界面规格）与站点文案适用
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.zh-hans)。

转载或改编时请署名「艺格 · 世界艺术风格图谱」并附上来源链接。

## 3. 图片 — 逐条授权，不适用统一许可

`assets/img/styles/*.jpg` 的 135 张图片来自不同馆藏机构，**每张的授权各自独立**，元数据在 `assets/img/credits.json`
（字段 `license` / `credit` / `sourceUrl` / `source`）。站内详情抽屉与 `#/about` 页也逐条列出。

当前分布：

| 许可 | 数量 | 使用要求 |
| --- | --- | --- |
| CC0 1.0 / Public Domain | 124 | 可自由使用，无需署名 |
| CC BY 2.0 / 4.0 | 2 | 需署名作者与来源 |
| CC BY-SA 3.0 / 4.0 | 9 | 需署名，**且衍生作品须以相同许可发布** |

**使用图片前请核对 `credits.json`**。CC BY-SA 的图片在再分发时必须保留署名并沿用相同许可 —— 这条不能靠「项目整体是 MIT」绕过。

### 署名格式

直接使用 `credits.json` 里的 `credit` 字段即可：

```
Laterthanyouthink, CC BY-SA 4.0, via Wikimedia Commons
William Adolphe Bouguereau (French, 1825–1905), 1855, Cleveland Museum of Art (CC0)
```

## 怎么合规地再用这个项目

| 你要做的事 | 需要做什么 |
| --- | --- |
| 拿代码做自己的站点 / 产品 | 保留 MIT 版权声明即可 |
| 引用风格数据或文案 | 署名 + 附来源链接 |
| 复用某张图片 | 查 `credits.json`，按该条的许可署名 |
| 复用多张图片做图集 | 逐条署名；CC BY-SA 的部分会让整个图集受相同许可约束 |

## 变更许可

本项目的许可分层由维护者决定。若你需要不同的授权（例如商用授权或图片授权变更），请开 issue 说明用途。

图片的原始授权由馆藏机构决定，维护者无法代为变更。
