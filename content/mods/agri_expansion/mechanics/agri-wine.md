---
title: 批量酿酒（酿酒终端、酒曲、酒桶陈化与装瓶）
mod: agri_expansion
---

*适用版本：深空当铺／可能是牧场物语（agri_expansion）v2.0.12*

批量酿酒把原版的一瓶一瓶酿酒改成「一缸一批」：酿酒终端按水箱里实际装的水量投料发酵，隔夜出酒；成酒灌进 30 L 酒桶继续陈化，再一次性封进桶里排好的空瓶。装瓶时按酒的品质分与酒瓶档次加价，药曲酿出的酒还会带回头的客人（据 README；据 UpdateNotes-2.0.12.txt）。

## 触发条件

- 触发时机：原版酿酒（酿酒师）解锁之后，升级树里出现「批量酿酒」服务（`agri_expansion.BULK_BREWING`），购买后把一台酿酒终端和一枚普通酒瓶打印芯片直接发放到住处（据 AgriWineAccess.cs:33-45；据 AgriWineAccess.cs:62-66）。
- 前置条件：节点前置是原版的 `WINEMAKER`，费用是原版酿酒师解锁费用的 1.5 倍，模块副标题写作 Referral（据 AgriWineAccess.cs:32；据 AgriWineAccess.cs:36；据 AgriWineAccess.cs:41）。
- 入手途径：酒桶、高级酒瓶、奢华酒瓶的打印芯片不随解锁发放，找退休酿酒师买；终端本人也可以补购，普通酒瓶芯片只发不卖（据 AgriWineAccess.cs:43；据 AgriWineAccess.cs:97-104；据 README）。
- 概率与判定：解锁本身没有概率；之后的判定集中在发酵夜数与品质，酒曲种类决定这两项，另有一条回头客概率（据 AgriWineCatalog.cs:99-126）。

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 备水 | 把盛水的容器拖到终端机身（内置水箱）上加水，水量就是这一批的体积 | 水箱自带 3 L 容量，起步只放得下 3 L（据 AgriWineWaterTank.cs:35；据 AgriWineTerminal.cs:96） |
| 2. 选酒与酒曲 | 「选择待制作的酒液」七选一；「选择酒曲」从六个酒曲里选一种 | 选中的酒曲决定发酵夜数、品质加成或回头客概率（据 AgriWineTerminal.cs:263-265；据 AgriWineTerminal.cs:576-594） |
| 3. 投料 | 作物放进原料栏，酒曲从成品栏、终端酒曲栏或农场仓库里扣 | 投料量按「容量段数」翻倍，见下文（据 AgriWineTerminal.cs:498-503；据 AgriWineTerminal.cs:856-873） |
| 4. 发酵 | 点「开始发酵」，每夜耗电 20，扣满夜数即出酒 | 酒曲不足、水不足、作物不足都会直接拒绝开酿（据 AgriWineTerminal.cs:829-877） |
| 5. 出酒 | 发酵完成后水箱里是成品酒（不再是「发酵中」酒液） | 出酒前不能灌桶或装瓶（据 AgriWineTerminal.cs:936-944；据 AgriWineTerminal.cs:987-994） |
| 6. 灌桶 | 输出栏放酒桶，点「灌入酒桶」，按桶的剩余容量灌入 | 往已有酒的桶里灌不同酒会提示串味，要再点一次确认（据 AgriWineTerminal.cs:1001-1019） |
| 7. 桶内陈化 | 酒桶每个夜晚自动陈化 1 天，每满 7 天品质 +1 | 陈化到 6 就封顶；串味酒液不再陈化（据 AgriWineItems.cs:351-362；据 AgriWineBatch.cs:87-95） |
| 8. 批量装瓶 | 空瓶放进酒桶的 45 个瓶位，点「批量封装」，每瓶扣 750 mL | 只封空瓶（未装酒、未在发酵）；酒不够就停（据 AgriWineItems.cs:263；据 AgriWineItems.cs:289-322） |
| 9. 出售 | 封好的酒变成酒类商品，价格 = 基础价 × 品质倍率 × 酒瓶倍率 | 品质 5 分以上或奢华瓶的酒另外算奢侈品（据 AgriWineItems.cs:402-421；据 AgriWineBatch.cs:157-160） |

规则要点：

- 终端不认「一批固定 3 L」：它按水箱里的实际水量开酿，`CropPortions` 以 3 L 为一段向上取整，投料量 = 配方基数 × 段数 × 2（据 AgriWineBatch.cs:78-85；据 AgriWineCatalog.cs:64-67）。
- 内置水箱最多 6 级；每投 2 个金属锭升一级、加 3 L，升到 18 L 后不再接受金属锭（据 AgriWineTerminal.cs:415；据 AgriWineTerminal.cs:773-789；据 AgriWineTerminal.cs:745）。
- 发酵期间缺电不会掉进度，只是整夜暂停并亮「电力不足，发酵暂停。」；补上电后继续扣夜数（据 AgriWineTerminal.cs:729；据 AgriWineTerminal.cs:951-960）。
- 普通酒曲按容量级数扣（起步 1 个，满级 6 个）；高级酒曲只扣 1 个，用完还回酒曲栏，可以反复用（据 AgriWineTerminal.cs:489-496；据 AgriWineItems.cs:127-133；据 AgriWineTerminal.cs:863-872）。
- 同一批酒只有一种酒液；把两种不同的酒灌进同一个桶会整桶变成「串味酒液」（`agri_wine_tainted`），品质归零、不能装瓶（据 AgriWineBatch.cs:107-114；据 AgriWineBatch.cs:34-44）。
- 酒桶不能手工倒进倒出，只能用终端的「灌入酒桶」和桶自己的「批量封装／排空酒桶」（据 AgriWinePreserveKegPatch.cs:8-18）。
- 也保留了单瓶路线：普通酒瓶可以直接装 2 个同种作物 + 1 份酵母或酒曲 + 750 mL 水发酵，只接受能单瓶做的四款酒（据 AgriWineBottleStartPatch.cs:42-53）。

### 酒曲

六种酒曲是三族 × 普通／高级，高级款名字前加「高级」，价格 200，普通款 35（据 AgriWineCatalog.cs:60-62；据 AgriWineCatalog.cs:79-82；据 AgriWineItems.cs:124）。

| 酒曲 | 作用 | 普通款 | 高级款 |
| --- | --- | --- | --- |
| 谷曲 | 缩短发酵 | 2 夜 | 2 夜，可重复使用 |
| 果曲 | 提高品质 | 品质 +1 | 品质 +2，可重复使用 |
| 药曲 | 回头客／成瘾 | 50% 回头客 | 80% 回头客，可重复使用 |

（据 AgriWineCatalog.cs:99-126；据 AgriWineItems.cs:135-136）

- 「酒曲制作机」在终端里另开一扇窗：普通款要 1 份普通酵母 + 3 个对应作物；高级款要 1 份无限酵母 + 12 个对应作物（药曲 24 个），且非药曲的高级款只收大株／巨大株（据 AgriWineTerminal.cs:791-813；据 AgriWineTerminal.cs:763-765）。
- 三族对应的作物是黄金穗（谷曲）、赤瓤果（果曲）、梦魇帽菇（药曲）（据 AgriWineCatalog.cs:58）。
- 酒曲库存会连农场仓库一起算，所以做好的酒曲放在农场仓库里也能直接开酿（据 AgriWineTerminal.cs:498-503）。

### 七款酒与配方

| 酒 | 基础价 | 单瓶可做 | 每 3 L 投料 |
| --- | --- | --- | --- |
| 旱藤根酒 | 80 | 是 | 旱地荆藤 ×4 |
| 脆瓜淡酒 | 80 | 是 | 脆节瓜 ×4 |
| 酒葫芦原酿 | 110 | 是 | 酒葫芦 ×4 |
| 赤瓤莓酒 | 120 | 否 | 赤瓤果 ×2 + 荧光莓 ×4 |
| 金穗粮酒 | 130 | 否 | 黄金穗 ×2 + 营养果 ×2 |
| 三果珍酿 | 150 | 否 | 酒葫芦 ×4 + 赤瓤果 ×2 + 荧光莓 ×4 |
| 荧光莓果酿 | 100 | 是 | 荧光莓 ×4 |

（据 AgriWineCatalog.cs:45-51；据 AgriWineCatalog.cs:64-67）

- 表中投料已按 3 L 一段算好（配方基数 ×2）；水箱装 6 L 就整体再翻一倍（据 AgriWineCatalog.cs:54；据 AgriWineCatalog.cs:64-67）。
- 荧光莓果酿是原版就有的酒，其余六款是本 mod 新增；单瓶路线只收旱藤根、脆节瓜、酒葫芦、荧光莓这四款（据 UpdateNotes-2.0.12.txt；据 AgriWineBottleStartPatch.cs:11-14）。

### 品质、陈化与价格

- 开酿时的初始品质 = 3 + 水质加成 + 酒曲加成 + 投料品质的加权平均，四舍五入后夹在 0–5（据 AgriWineCatalog.cs:222-227）。
- 水质档位取「5 − 纯度数组下标」，档位 4、5 才给 +1／+2；这两档对应沟渠水与铁锈水，纯水不加成（据 AgriWineCatalog.cs:224；据 AgriWineWaterTank.cs:87-91）。
- 投料品质按尺寸给：小株 −1、普通 0、大株 +1、巨大 +2；酒葫芦还会因为酿造等级（`AGRI_BREW_RANK`）每级再加 0.25，最多 +1；荧光莓直接读原版的果实状态（据 AgriWineCatalog.cs:206-220）。
- 陈化每 7 天品质 +1，品质上限 6（超出 5 分只在倍率上体现）（据 AgriWineBatch.cs:87-95）。
- 装瓶价 = 基础价 × 品质倍率 × 酒瓶倍率，向下取整：品质 0 分为 0、1 分 0.6、2 分 0.8、3–4 分 1.0、5 分 1.25、6 分及以上 1.5；普通瓶 1.0、高级瓶 1.2、奢华瓶 1.5（据 AgriWineBatch.cs:122-160）。
- 装瓶后按品质档给饮用强度（4 + 品质档），品质 5 分以上或奢华瓶另外标成奢侈品（据 AgriWineItems.cs:393-419）。
- 药曲酿的酒卖出后，有对应概率刷出一位指定买这款酒的回头客，预算取售价 ×2、最低 150（据 AgriWineRepeatSalePatch.cs:39-53；据 AgriWineRepeatAcceptPatch.cs:19-21）。

## 数值一览

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 解锁前置与费用 | 前置 `WINEMAKER`，费用为原版酿酒师解锁价 ×1.5 | 否 | 据 AgriWineAccess.cs:32；据 AgriWineAccess.cs:41 |
| 终端起步容量 | 3 L（1 级） | 是，投金属锭扩容 | 据 AgriWineTerminal.cs:96；据 AgriWineWaterTank.cs:35 |
| 每级扩容 | +3 L，需 2 个金属锭 | 否 | 据 AgriWineTerminal.cs:775-782 |
| 容量上限 | 18 L（6 级） | 否 | 据 AgriWineTerminal.cs:96；据 AgriWineTerminal.cs:745 |
| 发酵耗电 | 每夜 20 | 否 | 据 AgriWineTerminal.cs:14；据 AgriWineTerminal.cs:951 |
| 发酵夜数（谷曲族／其余） | 2 夜／4 夜 | 否 | 据 AgriWineCatalog.cs:99-106 |
| 普通酒曲消耗 | 等于容量级数（1–6 个） | 否 | 据 AgriWineTerminal.cs:489-496 |
| 高级酒曲消耗 | 1 个，用后可重复使用 | 否 | 据 AgriWineTerminal.cs:489-496；据 AgriWineItems.cs:127-133 |
| 酒曲价格 | 普通 35／高级 200 | 否 | 据 AgriWineItems.cs:124 |
| 果曲品质加成 | 普通 +1／高级 +2 | 否 | 据 AgriWineCatalog.cs:108-116 |
| 药曲回头客概率 | 普通 50%／高级 80% | 否 | 据 AgriWineCatalog.cs:118-126 |
| 投料倍数 | 每 3 L 一段，配方基数 × 段数 × 2 | 否 | 据 AgriWineCatalog.cs:54；据 AgriWineCatalog.cs:64-67 |
| 初始品质 | 基础 3，范围 0–5 | 由水质、酒曲、投料决定 | 据 AgriWineCatalog.cs:222-227 |
| 陈化速度与上限 | 每 7 天 +1，上限 6 | 否 | 据 AgriWineBatch.cs:87-95 |
| 酒桶容量 | 30 L | 否 | 据 AgriWineBatch.cs:12；据 AgriWineItems.cs:282 |
| 酒桶瓶位 | 45 个（9×5） | 否 | 据 AgriWineItems.cs:263 |
| 单瓶容量 | 750 mL | 否 | 据 AgriWineBatch.cs:8；据 AgriWineItems.cs:310 |
| 混酒结果 | 整桶变串味酒液，品质 0 | 无法避免，只能不混 | 据 AgriWineBatch.cs:107-114 |
| 品质价格倍率 | 0 分 0／1 分 0.6／2 分 0.8／3–4 分 1.0／5 分 1.25／6 分以上 1.5 | 否 | 据 AgriWineBatch.cs:122-145 |
| 酒瓶价格倍率 | 普通 1.0／高级 1.2／奢华 1.5 | 否 | 据 AgriWineBatch.cs:147-155 |
| 空瓶价格 | 高级 32／奢华 65 | 否 | 据 AgriWineItems.cs:177 |
| 终端与酒桶价格 | 终端 1000／酒桶 120 | 否 | 据 AgriWineTerminal.cs:204；据 AgriWineItems.cs:278 |
| 打印芯片价格 | 统一 100 | 否 | 据 AgriWineItems.cs:145 |
| 占格 | 终端 4×4／酒桶 3×3／酒瓶 1×4／酒曲与芯片 1×1 | 否 | 据 AgriWineTerminal.cs:203；据 AgriWineItems.cs:277；据 AgriWineItems.cs:196；据 AgriWineItems.cs:123；据 AgriWineItems.cs:144 |
| 单瓶直酿条件 | 1 份酵母或酒曲 + 2 个同种作物 + 750 mL 水 | 否 | 据 AgriWineBottleStartPatch.cs:42-53 |
| 单瓶发酵时间 | 谷曲族 1 夜／其余 2 夜（夜数折半） | 否 | 据 AgriWineBottleStartPatch.cs:76 |
| 酒桶陈化节奏 | 每个夜晚 1 天 | 否 | 据 AgriWineItems.cs:358 |
| 回头客预算 | 售价 ×2，最低 150 | 否 | 据 AgriWineRepeatSalePatch.cs:49 |

## 相关物品

- [[agri_brewing_terminal]] —— 酿酒终端，4×4，水箱起步 3 L，每夜 20 电。
- [[agri_wine_builtin_tank]] —— 内置水箱，终端自带，最多装到 18 L。
- [[agri_wine_barrel]] —— 酒桶，装 30 L 酒，带 45 个瓶位做批量封装。
- [[agri_wine_starter_0]] —— 谷曲，缩短发酵到 2 夜。
- [[agri_wine_starter_1]] —— 果曲，提高品质。
- [[agri_wine_starter_2]] —— 药曲，酿出的酒有成瘾性、会带回头的客人。
- [[agri_wine_starter_3]] —— 高级谷曲，同样 2 夜，可反复使用。
- [[agri_wine_starter_4]] —— 高级果曲，品质 +2，可反复使用。
- [[agri_wine_starter_5]] —— 高级药曲，80% 回头客，可反复使用。
- [[agri_wine_bottle_fine]] —— 高级酒瓶，空瓶 32，封装后加价 20%。
- [[agri_wine_bottle_luxury]] —— 奢华酒瓶，空瓶 65，封装后加价 50%。
- [[agri_wine_chip_barrel]] —— 酒桶打印芯片，插 3D 打印机用金属锭、导线和金属螺母打桶。
- [[agri_wine_chip_standard]] —— 普通酒瓶打印芯片，解锁时直接发一枚，废金属×2 打瓶。
- [[agri_wine_chip_fine]] —— 高级酒瓶打印芯片，向酿酒师购买。
- [[agri_wine_chip_luxury]] —— 奢华酒瓶打印芯片，向酿酒师购买。
- [[dryland_thorn]] —— 旱地荆藤，旱藤根酒的原料。
- [[crisp_gourd]] —— 脆节瓜，脆瓜淡酒的原料。
- [[wine_gourd]] —— 酒葫芦，酒葫芦原酿与三果珍酿的原料。
- [[redpulp]] —— 赤瓤果，果曲的原料，也进赤瓤莓酒与三果珍酿。
- [[golden_ear]] —— 黄金穗，谷曲的原料，也进金穗粮酒。

## 相关页面

- [种植与作物](agri-crops.html) —— 七款酒的投料作物都从这里来，尺寸决定投料品质。
- [料理与餐包](agri-cooking.html) —— 同一批作物的另一条加工线，含十款饮品。
- [香水（原料、配方与成品效果）](agri-perfume.html) —— 也按尺寸分档计值，可与酿酒对照看。
- [物品检索器](../search.html) —— 按物品 ID 查酒瓶、酒曲与芯片的完整数据。
- [深空当铺／可能是牧场物语](../mods/agri_expansion.html) —— mod 导航页，其余机制线从这里进入。
