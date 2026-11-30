# 图标补全 (P2b)

读完这一份就能把一次导出里"没有图"的物品处理干净。阶段位置在 P2 之后、
P3 素材审查之前; 产物是 `assets/vanilla-icons/` 里的补图, 以及
`.superpowers/workflow/<modId>/no-icon.txt` 里登记的真无图理由。

## 阶段契约

- 前置: P2 的 `data/` 已经写进在线仓库。
- 产物: `assets/vanilla-icons/<sprite>.png` 或 `assets/vanilla-icons/<modId>/<itemId>.png`;
  无法补全的物品写进 `no-icon.txt`。
- 阶段门: `node tools/workflow.js icons --repo <在线仓库根> --mod <id> --strict`
  退出 0 (没有未处理); 重导后构建通过; 长边 ≥512 的补图过素材审查。
- 失败: 逐件回到源码, 找不到图标来源就登记, 不要用相近图硬凑。

## 1. 盘点

```bash
node tools/workflow.js icons --repo "<在线仓库根>" --mod <modId>
```

输出三类: 补图 (已有 `<modId>/<itemId>.png`)、登记无图 (`no-icon.txt` 里有理由)、
未处理。`--strict` 时有未处理就退出 1。

也可以用同一口径手查: 数据里 `icon` 为 null 或空串的物品。

## 2. 逐件查来源

读声明里的 `icon` 与出处, 再回源码的创建工厂确认。按四类处理:

### 原版图集 (`vanilla:<atlas>/<sprite>`)

- 图集 key 写全路径: `vanilla:Items/items_medical/injector_pink`。
  写物品 id (`vanilla:pink_injector`) 是对不上的, 补图按名兜底也找不到。
- 从 `Probably Stolen_Data/resources.assets` 用 UnityPy 解出 Sprite,
  同名 sprite 按所属 Texture 名区分 (`xl` 在多个图集里都有)。
- 纯引用就直接用原图; 声明已经写对 key, 只缺补图文件。

### 原版图 + 效果 / 运行时生成

读生成代码, 把公式抄下来再离线复现, 不要凭观感调色:

- 灰度: 例如 `(r*30 + g*59 + b*11) / 100` 的整数除法, alpha 原样。
- 着色: 先算亮度 `(0.3r + 0.59g + 0.11b) / 255`, 再乘固定 tint 或 HSV。
- 叠加/裁剪: 记录输入 sprite、尺寸、过滤方式 (Point/Bilinear)。
- 克隆原版物品的, 用被克隆物品的图。

### 真无图

源码 `CreateItem(..., null, ...)` 且后续没有 `SetIconSprite` / `SetSprite` /
`SetSpriteAndShape`, 或纯程序绘制且不可复现。写进 `no-icon.txt`:

```
# 每行 `<物品 id> <理由>`; # 开头是注释
dsc_clinic_scanner_station 源码 CreateItem 传 null, 游戏内只有 unknown 占位图
```

理由要有证据 (文件:行号或函数名)。指代性物品 (各种"少女") 不硬补, 等专门的
立绘或材质包。

## 3. 补图放哪

- `assets/vanilla-icons/<sprite>.png`: 通用原版 sprite, 按裸名兜底。
- `assets/vanilla-icons/<modId>/<itemId>.png`: 单件覆盖, 优先于通用图;
  运行时生成的图一律放这里。

两条都在本仓库 (不是在线仓库), 因为是提取管道的素材源, 随 `assets/` 一起分发。

## 4. 生成方式

用临时脚本 (UnityPy + PIL), 脚本放 temp 不进仓库; 补图本身入库。
不要写进构建或导出流程: 图片是成品, 构建时只复制。

## 5. 落库与复验

1. 重新导出: `node tools/export.js --export-data "<临时目录>"`, 对比差异只应来自补图。
2. 把变化的 `data/mods/<id>.json` 与 `assets-src/mods/<id>/` 复制进在线仓库。
3. 构建, 抽查物品页的 `assets/items/<modId>/<文件>.png` 是否出现。
4. `review check` 与 `review slots`; 大图先过审查。
5. `icons --strict` 退出 0, 记 ledger 的 `## P2b Icons`。

## 常见错误

- 拿物品名猜图, 或把原版占位图 (`unknown`) 当图标。
- 声明里写 `vanilla:<物品 id>`。
- 补图只放到在线仓库: 下次导出会被清掉, 必须落在本仓库 `assets/vanilla-icons/`。
- 每次构建重新生成图 (禁止; 补图是入库 PNG)。
- 把"游戏里本来就没有图"的物品硬塞一张相近图, 读者会以为游戏里长这样。
