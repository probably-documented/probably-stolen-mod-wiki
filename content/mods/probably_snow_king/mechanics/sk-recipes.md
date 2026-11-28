---
title: 配方手册
mod: probably_snow_king
---

*适用版本：奶茶拓展：深空冰城（probably_snow_king）v3.0.53*

配方手册是深空冰城的查询工具：物品本身是一本 2×3 格的【饮品配方手册】，使用后在屏幕上打开一块米黄纸面的自绘窗口，按分组列出每条饮品配方的材料、原料成本、标准售价与利润；窗口是盖在界面上的覆盖层，窗口盖住的地方点不穿（据 RecipeBook.cs:259-336；据 RecipeBookWindow.cs:682-817；据 RecipeBookRaycastBlockPatch.cs:10-18）。

手册只是查阅入口，不会替你解锁或随机配方；本 mod 的配方在装好 mod 后就全部注册，个别分组是否出现只取决于有没有装《酿酒扩展》（据 FruitIntoWaterDrinkDirectoryPatch.cs:9-37；据 RecipeBook.cs:817-835）。

## 触发条件

- 获得方式：冰城分仓库的批发摊把配方手册列为固定货品，玩家尚未持有时就会上架一本（据 WholesaleStock.cs:35-54；据 README:152）。
- 获得方式：说明文件与设置项都写「开局自动发放、丢了会补」（据 README:40；据 Core.cs:343）。当前 v3.0.53 的反编译源码里，负责自动发放的 `RecipeBook.TryGrant` 仍在，但全程序集搜不到调用点；实际是否还会自动补发，待补充。
- 触发时机：双击手册、使用或激活手册，都会调用同一个开关，窗口随即打开；0.3 秒内的重复触发被丢弃（据 RecipeBookUsePatch.cs:7-28；据 RecipeBookActivateItemPatch.cs:7-26；据 RecipeBook.cs:665-681）。
- 触发时机：饮品机面板第 3 行第 2 列有一个「配方手册」按钮，点它打开同一个窗口，不用退出机器界面（据 DrinkMachine.cs:91-97、575-630）。
- 前置条件：设置项「自动发放饮品配方手册」默认开启；关掉后手册的打开、使用与激活入口一并失效，补丁直接放行原版逻辑（据 Core.cs:343；据 RecipeBookUsePatch.cs:12-16；据 RecipeBookActivateItemPatch.cs:12-16）。
- 前置条件：手册归属判定按物品 id `SnowKing_recipe_book` 或标签 `SNOWKING_RECIPE_BOOK`，复制品、改名件只要保留其一就能打开（据 RecipeBook.cs:209-227）。
- 概率与判定：打开窗口本身不掷骰；手册里出现的配方条目只由「装了哪些 mod 的表」决定（据 RecipeBook.cs:817-835）。

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 拿到手册 | 批发摊在玩家未持有时固定上架一本；设置项也声称开局自动发一本 | 自动发放的调用链待补充（据 WholesaleStock.cs:41-52；据 README:40） |
| 2. 打开 | 双击 / 使用 / 激活手册，或点饮品机的「配方手册」按钮 | 同一入口，0.3 秒防抖（据 RecipeBook.cs:665-681） |
| 3. 延迟开窗 | 请求先挂起，等鼠标松开后再等两帧才建窗口，避开双击本身的点击 | 建窗失败会提示「配方窗口打开失败，详见日志」（据 RecipeBookWindow.cs:192-198、1008-1031） |
| 4. 铺内容 | 顶部是标题与副标题，下面是三条「调配方法」，再往下按分组排配方卡片 | 标题「饮品配方手册」，副标题「深空冰城 · 现调饮品图鉴」（据 RecipeBookWindow.cs:394-402、446-481） |
| 5. 查卡片 | 每张卡片列小杯名、序号、材料图标与数量、原料成本、风味、标准售价与利润 | 成本与售价是估算，见「数值一览」（据 RecipeBookWindow.cs:738-817） |
| 6. 操作窗口 | 拖标题栏移动、拖右下角缩放、滚轮翻页、拖右侧滚动条、A−/A+ 调字号、Esc 或 × 关闭 | 窗口尺寸与字号会被夹在上下限内（据 RecipeBookWindow.cs:585、1282-1308） |
| 7. 关闭 | 再点一次手册或按 Esc 关闭，恢复原来的鼠标交互 | 窗口打开期间原版框选被挡下（据 RecipeBookWindow.cs:180-190；据 RecipeBookRaycastBlockPatch.cs:10-18；据 RecipeBookMultiSelectBlockPatch.cs:7-10） |

规则要点：

- 手册内容在每次打开时重新生成，不缓存旧表；改配方、装或卸《酿酒扩展》后重开即可看到变化（据 RecipeBookWindow.cs:682-714）。
- 卡片按四张表依次排列，分组标题依次是「经典饮品」「红茶基底」「咖啡基底」「酿酒拓展联动」；联动组只在装了《酿酒扩展》时出现（据 RecipeBook.cs:683-698；据 FruitIntoWaterDrink.cs:822-828）。
- 手册列的是小杯名（如「芝士乳香奶盖」），不额外写「大桶」前缀；序号显示「当前 / 总数」（据 FruitIntoWaterDrink.cs:47-48；据 RecipeBookWindow.cs:786-789）。
- 手册只合并四张配方表，咖啡热饮表不在其中，因此八款热饮在手册里没有卡片（据 RecipeBook.cs:817-835）。
- 手册没有「已解锁 / 未解锁」状态：全部 25 条基础配方一开始就能查到，没有按进度逐条开放的设定（据 RecipeBook.cs:817-835；据 FruitIntoWaterDrinkDirectoryPatch.cs:13-37）。
- 打开手册不消耗物品，也不改变物品本身；手册的基础价值是 25¢（据 RecipeBook.cs:269-276）。

## 配方分组与开放条件

| 分组 | 条数 | 出现条件 | 来源 |
| --- | --- | --- | --- |
| 经典饮品（第一代） | 11 | 始终出现 | 据 FruitIntoWaterDrink.cs:823-835 |
| 红茶基底（第二代） | 6 | 始终出现 | 据 FruitIntoWaterDrink.cs:837-844 |
| 咖啡基底（第三代冷饮） | 8 | 始终出现 | 据 FruitIntoWaterDrink.cs:846-856 |
| 酿酒拓展联动 | 6 | 检测到 mod id `brewing_expansion` 才出现 | 据 BrewLinkGate.cs:7、41-49；据 RecipeBook.cs:825-828 |
| 咖啡热饮 | 8 | 不单独进手册 | 据 FruitIntoWaterDrink.cs:858-866；据 RecipeBook.cs:817-835 |

- 判定软兼容只看字符串 id：`ModHook.OnModAssetsLoaded` 回调里把 `mod.Manifest.ID` 与 `brewing_expansion` 逐一比对，命中才置位；manifest 不写前置（据 BrewLinkGate.cs:41-49；据 manifest.xml:12）。
- 没装《酿酒扩展》时，6 款联动饮品的物品目录工厂其实照常注册，但手册分组与调配匹配都按 `IsLoaded()` 过滤掉（据 FruitIntoWaterDrinkDirectoryPatch.cs:33-37；据 FruitIntoWaterDrink.cs:372；据 RecipeBook.cs:882-901）。
- 联动配方里不带罐装红茶的三款（杨梅摇摇奶昔、星尘莓厚乳、坠羽气泡果茶）在手册纯文本里会加「（无茶）」后缀；自绘窗口的卡片不显示这个后缀（据 RecipeBook.cs:889-900）。

## 订单需求的随机抽取

手册是查配方的地方；店里真正会「随机抽」的是饮品订单的需求。每位爱好者到店随身带冰城、瑞雪各一张订单，5¢ 一张、3 天内有效；买下后双击提交，系统按需求条数把结算价抬高（据 DeliveryOrder.cs:66-68；据 README:355-361）。

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 第一段抽取 | 掷一次 0/1：一半概率同时抽「糖度」和「小料数量」两条，另一半概率从通用池抽 1 条 | 糖度二选一、小料数二选一，所以这一段是 2 条或 1 条（据 DeliveryOrder.cs:317-325） |
| 2. 第二段抽取 | 再掷一次 0/1：一半概率从品牌池抽 1 条，与已有需求重复则不加 | 冰城池是红茶 / 非红茶，瑞雪池是热饮 / 非热饮（据 DeliveryOrder.cs:326-334） |
| 3. 去重与结算 | 需求条数落在 1～3 条，结算倍率随条数上升 | 倍率 = 1 +（30 + 5 × 条数）÷ 100（据 DeliveryOrder.cs:338-341） |

- 通用池四种：三分糖、七分糖、加两种小料、加三种小料；三分糖要求甜度 1、七分糖要求甜度 2，小料两项分别要求杯上正好 2 种或 3 种（据 DeliveryOrder.cs:60、297-300）。
- 品牌池：冰城订单抽「红茶 / 非红茶」，瑞雪订单抽「热饮 / 非热饮」；热饮按物品 id 是否以 `_hot` 结尾判定（据 DeliveryOrder.cs:62-64、301-312）。
- 因此订单可能要求的具体饮品并不预先指定，只给类别与做法条件；能对上哪一款，要回手册里按分组找（据 DeliveryOrder.cs:276-307）。

## 数值一览

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 手册售价（基础价值） | 25¢ | 否 | 据 RecipeBook.cs:271 |
| 手册占格 | 2×3 | 否 | 据 RecipeBook.cs:43-45、279 |
| 手册物品类型 | DOCUMENT | 否 | 据 RecipeBook.cs:323 |
| 手册标签 | SNOWKING_RECIPE_BOOK | 否 | 据 RecipeBook.cs:14、331 |
| 打开防抖 | 0.3 秒 | 否 | 据 RecipeBook.cs:669-675 |
| 窗口默认尺寸 | 760×660 | 可拖动缩放 | 据 RecipeBookWindow.cs:81 |
| 窗口最小尺寸 | 560×380 | 否 | 据 RecipeBookWindow.cs:67-69、1305 |
| 窗口最大尺寸 | 1500×1000，且不超过画布减 40 | 否 | 据 RecipeBookWindow.cs:71-73、1289-1303 |
| 字号范围 | 80%～160%，每按一次 10% | 否 | 据 RecipeBookWindow.cs:1306-1308 |
| 手册收录配方数 | 25 条；装《酿酒扩展》后 31 条 | 否 | 据 RecipeBook.cs:817-835；据 FruitIntoWaterDrink.cs:823-875 |
| 一代 / 红茶 / 咖啡冷饮 / 联动条数 | 11 / 6 / 8 / 6 | 否 | 据 FruitIntoWaterDrink.cs:823-875 |
| 热饮进手册条数 | 0（热饮表未合并） | 否 | 据 RecipeBook.cs:817-835 |
| 自动发放重试上限 | 10 次 | 否 | 据 RecipeBook.cs:390-393 |
| 发放重试间隔 | 2 的 n 次方秒，上限 30 秒 | 否 | 据 RecipeBook.cs:413-428 |
| 发放存档标记 | `recipe_book.granted` | 否 | 据 RecipeBook.cs:47、399 |
| 卡片原料成本 | 各材料标准价值之和 | 否 | 据 RecipeBookWindow.cs:819-832 |
| 卡片标准售价估算 | 四舍五入（（120 + 原料成本）× 1.2 ÷ 2） | 否 | 据 RecipeBookWindow.cs:833-836 |
| 卡片利润估算 | 售价 − 四舍五入（（120 + 原料成本）÷ 2） | 否 | 据 RecipeBookWindow.cs:835-836 |
| 订单需求条数 | 1～3 条 | 否 | 据 DeliveryOrder.cs:314-336 |
| 通用需求池 | 三分糖 / 七分糖 / 加两种小料 / 加三种小料 | 否 | 据 DeliveryOrder.cs:60 |
| 品牌需求池 | 冰城：红茶 / 非红茶；瑞雪：热饮 / 非热饮 | 否 | 据 DeliveryOrder.cs:62-64 |
| 订单结算倍率 | 1 条 ×1.35、2 条 ×1.40、3 条 ×1.45 | 否 | 据 DeliveryOrder.cs:338-341 |
| 订单售价 / 有效期 | 5¢ / 3 天 | 否 | 据 DeliveryOrder.cs:66-68 |

> 卡片上的「标准售价」按 3000 ml 标准水 120¢ 估算，不考虑水质倍率、品质倍率与加料加糖，实际售价以调配时的结算为准（据 RecipeBookWindow.cs:833-836；据 FruitIntoWaterDrink.cs:2501-2548）。

## 相关物品

- [[SnowKing_recipe_book]] —— 手册本体，使用后打开配方窗口，基础价值 25¢。
- [[SnowKing_lemon_hammer]] —— 调配方法第一条里的萃取工具，手册顶部就画着它。
- [[SnowKing_drink_machine]] —— 面板上带「配方手册」按钮，打开的是同一个窗口。
- [[SnowKing_canned_black_tea]] —— 红茶基底六款配方的共同材料，手册单独分组。
- [[SnowKing_order_icecity]] —— 冰城订单，需求从通用池与「红茶 / 非红茶」里抽。
- [[SnowKing_order_ruixue]] —— 瑞雪订单，需求从通用池与「热饮 / 非热饮」里抽。

## 相关页面

- [果实萃取](sk-extract.html) —— 前一道工序：水罐投料、柠檬锤萃取与浓度来源。
- [饮品调配](sk-mixing.html) —— 配方判定、出杯数、加料加糖与饮品机。
- [奶茶拓展：深空冰城](../mods/probably_snow_king.html) —— mod 导航页，其余机制线从这里进入。
