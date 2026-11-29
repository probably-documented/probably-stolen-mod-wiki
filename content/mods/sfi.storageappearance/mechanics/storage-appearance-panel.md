---
title: '外观窗口与快捷键（容器换装、自定义贴图、动态造型）'
mod: sfi.storageappearance
---
*适用版本：储藏区美化（sfi.storageappearance）v1.2.8H2*

在支持的容器上按 F7 打开外观窗口，按风格与品类挑选贴图；选择立即写进容器自己的存档标签，随存档保存，也能一键恢复游戏原版。机器区可用动态造型，走私者暗格可借用储藏区贴图。

## 触发方式

- 默认快捷键是 F7（`KeyCode` 288）；鼠标停在支持容器的图标上按下即打开，窗口开着或在输入文字时不重复触发（据 AppearanceShortcut.cs:28、44、245-268）。
- 打开前会用 EventSystem 对鼠标位置做射线，找到物品图标所属的 `GameItemElement`；显示用物品（display only）不响应（据 AppearanceShortcut.cs:275-303）。
- 正在拖动物品、已装备物品、物品被钉住或设置窗口开着时，F7 不生效（据 AppearanceShortcut.cs:259-268）。
- 容器原版的 Toggle 按钮也能打开外观窗口；如果这个容器本来不能切换，点它只会打开外观（据 VanillaToggleAppearance.cs:45-101）。
- 快捷键可在 Mod 设置的「常规」里关闭或改键；改键时弹出 390×154 的捕获窗，按 Esc 取消，游戏保留键不能绑定（据 AppearanceShortcut.cs:66-111、165-183）。

## 支持的容器

- 识别的容器 ID：`storage_bay`、`storage_bay_large`、`machine_bay`、`machine_bay_ext`、`hypertech_bay`（据 SkinCatalog.cs:364-388）。
- 按贴图识别的变体：简易储藏区映射到储藏区；枪匠与化学家的储藏区映射到储藏区；走私者暗格按 `smuggler_bay` / `smuggler_bay_large` 区分（据 SkinCatalog.cs:389-425）。
- 装「酿酒拓展」后额外识别 `be_xuxu_mini_storage` 的四种贴图，以及 `be_compact_smuggler_bay`（据 SkinCatalog.cs:315-336、413-420）。
- 每种容器可用的风格不同：储藏区是原版风格与专属造型；走私者暗格多一个暗格线稿；机器区是动态与静态；超科技储藏区四种都有（据 SkinCatalog.cs:80-103、253-272）。

## 外观窗口

- 窗口是游戏内的 overlay，默认 500 宽；同时有多种风格且第一项不是机器风格时用 704 宽（据 AppearanceWindow.cs:59-78）。
- 顶部「当前：…」显示正在用的风格与品类；没有外观时显示「游戏原版」（据 AppearanceWindow.cs:483-491）。
- 左侧是风格页签与「自定义」；右侧是 104×90 的网格，图标 64 像素，缩略图之间有 8 像素间距（据 AppearanceWindow.cs:104-142、288-297）。
- 点缩略图立即应用并刷新「当前」一行与选中边框；底部有「恢复游戏原版」与「关闭」，Esc 也能关（据 AppearanceWindow.cs:78-80、136-143、342-358）。
- 贴图缺失或像素尺寸对不上时，该格显示为不可点的按钮，提示「贴图不可用」（据 AppearanceWindow.cs:299-325、SkinCatalog.cs:471-492）。

## 推荐与自定义

- 「推荐」页按风格列出品类：储藏区原版 32 类、专属造型 25 类（去掉文档、出售区、进出料口、化学物、植物·2、违禁品等 7 类）；走私者暗格 13 类；机器区 8 类（据 SkinCatalog.cs:104-195）。
- 「自定义」页只列像素尺寸相同、目标容器支持该风格、且源容器不是当前容器的贴图；所以走私者暗格可以用储藏区贴图（据 SkinCatalog.cs:274-296、zh.csv `mod_description`）。
- 自定义页按「源容器 / 风格」分组，每页最多 3 行，超过时底部用 `<` / `>` 翻页（据 AppearanceWindow.cs:206-235、174-193）。
- 像素尺寸：迷你储存区与四十七「小」暗格 32，机器区 64，其余 48（据 SkinCatalog.cs:559-572）。

## 动态造型

- 只有「动态风格」用动画图集；「静态风格」仍是单张图（据 SkinCatalog.cs:574-581）。
- 图集按 8 列排布，每个造型 24 到 80 帧，单帧 30 到 160 毫秒循环，多数是 80 到 120 毫秒（据 MachineAnimations.cs:32-55、MachineAnimationFrames.cs:7-199）。
- 窗口里的缩略图也会跟着动，选中后容器本体同步播放（据 AppearanceWindow.cs:299-316、382-400）。

## 保存与恢复

- 选择结果写进物品状态里的 `sfi.storageappearance.skin` 标签，值是风格与品类拼成的键，自定义贴图还带来源前缀，随存档保存（据 SkinCatalog.cs:583-605）。
- 「恢复游戏原版」删掉这个标签并让容器重新取图（据 SkinCatalog.cs:607-618）。
- 关闭 mod 时会关闭窗口、停止动画并让已换装的容器重新取图；卸载场景时关闭窗口并清掉已销毁物品的记录（据 StorageAppearanceMod.cs:74-96）。

## 设置项

| 设置 | 默认值 | 取值与说明 | 来源 |
| --- | --- | --- | --- |
| 启用外观快捷键 | 开 | 关掉后只能用容器原版的 Toggle 按钮打开 | 据 AppearanceShortcut.cs:74 |
| 外观快捷键 | F7 | 点按钮后按下新键；Esc 取消；保留键不可绑定 | 据 AppearanceShortcut.cs:76、87-111、165-183 |

设置分组名是「常规 / General」，界面文字随游戏语言切换，支持 8 种语言（据 AppearanceShortcut.cs:73-76、manifest.xml）。

## 兼容与边界

- 与 Advanced Optimization 的独立渲染兼容：检测到它的 `ValidatePartialSprite` 前缀时走单独分支，没检测到就按原版路径（据 AdvancedOptimizationCompatibility.cs:48-65）。
- 只对识别出的容器生效；容器 ID 或贴图对不上时，按 F7 和 Toggle 都不会打开窗口（据 SkinCatalog.cs:428-435）。
- 换装只改显示贴图，不改容器容量、物品内容或机器逻辑（据 SkinCatalog.cs:598-618）。
