---
name: asset-review
description: 用于决定一次导出里的哪些贴图可以进 wiki, 用本地网页让人逐张确认, 把判定落成合规资源表并检查落库结果。
---

# 素材审查

读完这一份就能独立做完。规矩只有一条最重要: **图和判定都由人, 不由模型。**

## 阶段契约

- 在 workflow 里的位置: P3.
- 前置: P2 的数据与占位贴图已经在在线仓库里; 输入是一次导出的产物.
- 产物: `review/assets.json` 里的人工判定; 落库后的贴图.
- 阶段门: `review check` 没有未审的; `review slots` 与表一致.
- 失败: 回到收集与审查网页; 模型和脚本都不判断图片内容.
- 命令: `node tools/workflow.js status --mod <id>`, `node tools/review.js ...`.

## 硬规定

- **模型和脚本都不判断一张图是不是成人内容, 也不替用户写 `keep` / `remove`。**
  有些模型平台会直接拒绝带这类图的请求, 所以不要派子代理去「看图」, 也不要自己
  读像素或凭文件名猜。候选清单由脚本出, 判定由人在网页上勾, 或人手工改表。
- 用户暂时不开网页时, 就停在「候选清单已经列好, 等用户勾」这一步。**不要用
  全 `remove` 或全 `keep` 代替审查** — 前者等于把成人向的图全删掉, 后者等于不经
  审就放行。
- 只有被 wiki 真正用到的图才审 (`collect` 只看数据与内容里引用到的图标)。

## 开始之前: 先说清要审多少

```bash
node tools/review.js collect --data <导出目录>/data --out <候选文件>
node tools/review.js check --data <导出目录>/data --assets review/assets.json
```

`collect` 打印用到的图标总数、按 mod 的分布与候选数; `check` 只列还没有记录的
候选, 没有就说明都审过了。把「这次要审 N 张, 来自 A/B/C 这几个 mod」告诉用户,
再动手。

明显不是成人内容的全年龄小图标由规则自动放行 (候选规则在 `tools/review/rules.js`),
不需要人确认; 这一点也在给用户的说明里写清。

## 输入与产出

输入: 一次导出的产物 (`data/` 与 `assets-src/mods/`)。

产出:

1. `review/assets.json` — 人工判定表, 键是源文件内容的 sha256 (mod 更新后没变过的
   图不用重审, 变过的自动回到「未审」)。**这张表留在本地**: 它记录的是这一台
   机器上的判定, 不进发布包 (在 `.gitignore` 里); 要给别人看审查结果, 看落库后
   的贴图本身 (被剔除的槽位是占位图);
2. 落库后的贴图镜像: 判 `remove` 的槽位写出占位图, 判 `keep` 的写原图。

## 步骤

1. **列候选**。`collect` 与 `check`, 把数量与来源报给用户。
2. **先看一眼拒绝**。不带表导出一遍, 确认候选没记录时会拒绝 (中文报未审张数与前
   五个文件名)。这证明「未审不得入库」真的生效, 再往下。
3. **起审查网页**:
   ```bash
   node tools/review.js serve --data <导出目录>/data --assets review/assets.json
   ```
   这是**长驻进程** (默认 30 分钟没有请求才自行超时), 提交后自动关闭; 用后台
   运行时把超时设得比 30 分钟长, 否则命令会被杀掉、用户的勾选白做。默认会尽力
   打开系统浏览器, 失败忽略 (把地址给用户即可)。词条里如果引用了图片, 用
   `--content <导出目录>/content` 一并收集。把打印的地址 (带一次性令牌) 交给
   用户, 等用户在网页上勾完提交。网页默认全勾, 取消勾选的会换成占位图。用户
   不方便开网页时, 由人手工编辑 `review/assets.json`。
4. **落库**:
   ```bash
   node tools/export.js --export-data <目标目录> --assets review/assets.json
   ```
5. **自检**:
   ```bash
   node tools/review.js check --data <目标目录的 data/> --assets review/assets.json
   node tools/review.js slots --data <目标目录的 data/> --assets review/assets.json --mirror <目标目录>/assets-src/mods
   ```
   `check` 应该没有未审的; `slots` 的报出应该为空 (被取消的槽位是占位图, 其余是
   原图)。
6. **写词条期间的中间态**: 还没审完、但需要一份能构建的数据时, 用
   `--placeholder-textures` 导出 (候选槽位一律占位)。这不是审查结果, 审完要重新
   正常导出。

## 做完之后怎么复验

- `check` 没有未审的候选;
- 落库目录里, 表里 `remove` 的槽位与 `assets/placeholder.png` 逐字节相同, `keep`
  的与原图相同;
- `review/assets.json` 的条目数与候选数对得上, 没有多出来的哈希;
- 给用户的总结里写清: 审了多少张、剔除多少张、哪些 mod。

## 占位图的来历

源文件是 `assets/placeholder.svg`, 实际用的是栅格化后的 `assets/placeholder.png`。
要改样子就改 SVG, 再跑 `node tools/rasterize.js` 重新生成 PNG (重新生成的哈希会变,
不要顺手换掉已入库的那张)。

## 常见错误

- 派子代理去看图, 或自己按文件名/尺寸猜内容。
- 自己手挑文件复制, 绕过 `review/assets.json`。
- 把「全 remove」当成安全的审查结果 (等于删掉所有成人向图), 或「全 keep」当成
  省事。
- 没审完就用 `--placeholder-textures` 以外的办法强行导出。
- 审完之后忘了重新导出, 落库目录里还是占位图。
