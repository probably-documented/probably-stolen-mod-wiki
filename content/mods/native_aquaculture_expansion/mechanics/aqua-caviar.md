---
title: '珍珠、鱼子酱与腌制(海贝开壳、精制鱼子酱、盐腌肉)'
mod: native_aquaculture_expansion
---
*适用版本: Go Fishing! 水产养殖扩展(native_aquaculture_expansion) v0.1.10*

捕上来的东西有两条变现路线: 完整海贝用刀具开壳赌珍珠, 鱼子酱与肉类进腌制台加工. 腌制台默认一个槽位, 用金属锭扩到四个, 每批固定 2 天; 精制鱼子酱要鱼子酱、盐和空罐头盒, 腌肉只要肉和盐. 本拓展还提供一套可开关的食材新鲜度规则.

## 触发条件

- 开壳: 拿一把带 `BLADE_ITEM_TAG` 的刃具, 对自己拥有的完整海贝使用; 海贝不能是完全腐烂状态, 每次消耗 1 只, 产物要有地方放(据 ShellOpening.cs:19-26、ShellOpening.cs:84-95).
- 可开壳的刃具: 厨刀、切肉刀、美工刀、剥皮刀、战斗匕首、战斗砍刀、短柄斧、玻璃刀(据 zh.csv `aq_fd48eaf2c0ee8fdb`).
- 精制鱼子酱: 腌制台里放 1 份鱼子酱、1 份食用盐、1 个空罐头盒; 只认 id 为 `caviar` 的鱼子酱, 鲟鱼卵不能直接投(据 CaviarRecipe.cs:7-14、ProcessingJob.cs:108-117).
- 腌肉: 1 份鱼尸、鱼肉片或鼠肉加 1 份食用盐, 不需要空罐头盒; 活鱼、已腌制过的肉、腐烂原料与垃圾级污染原料都不收(据 ProcessingJob.cs:94-101、ProcessingJob.cs:120-130).
- 槽位: 腌制台默认 1 个加工槽, 每投 1 枚金属锭扩 1 个, 最多 4 个; 各槽独立投料、计时与取货(据 BriningStation.cs:165-172、BriningStation.cs:198-209).
- 新鲜度: 是设置项, 默认关闭; 关闭时不受未腐烂限制, 也不会继续腐败(据 AquacultureSettings.cs:11).

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 开壳 | 刃具作用于完整海贝, 掷 0-9999 决定空壳、普通珍珠还是大珍珠, 然后消耗 1 只海贝 | 空间不足时海贝保留(据 ShellOpening.cs:28-42、ShellOpening.cs:170-193) |
| 2. 备料 | 腌制台每个槽位有原材料、食用盐、空罐头盒、加工、成品五个面板 | 只有精制鱼子酱用得上空罐头盒(据 BriningStation.cs:49-68) |
| 3. 开始加工 | 判定槽位空闲、成品槽为空、原料属于自己且未腐烂, 然后立即消耗每样 1 单位 | 加工中投入槽锁定(据 ProcessingJob.cs:80-167、BriningStation.cs:106-126) |
| 4. 记录成品参数 | 记下原料价值、热量与朊病毒标记; 精制鱼子酱在取货时改用固定品质 | 腌肉成品价值按原料价值重算(据 ProcessingJob.cs:148-152) |
| 5. 夜间推进 | 每睡一觉算 1 天, 满 2 天可取出; 同一天不会重复推进 | 打开界面不推进(据 ProcessingJob.cs:235-255) |
| 6. 取成品 | 成品进成品槽, 之前要清空上一批 | 精制鱼子酱固定为高级鱼子酱(据 ProcessingJob.cs:270-325) |

规则要点:

- 开壳概率按新版判定: 空海贝壳 70%, 普通珍珠 25%, 大珍珠 5%; 旧存档里没有新版掷点标记的海贝沿用 85% / 15% / 1%(据 PearlLottery.cs:7-31).
- 珍珠是纯奢侈品, 不能吃也不能养; 空海贝壳不带生态标签, 也改善不了养殖缸(据 ExtensionItemDirectory.cs:23、ExtensionItemDirectory.cs:70-76).
- 完整海贝不会繁殖, 也不会自动产珠; 可以直接卖, 或放进养殖缸加 4 点生态活力(据 TankEcology.cs:218-225).
- 鱼子酱精制 2 天, 成品固定为品质 3 的高级鱼子酱, 基础价 480, 不按原版鱼子酱的品质折算(据 CaviarRecipe.cs:5、ProcessingJob.cs:295-298、ProcessingProducts.cs:41-63).
- 高级鱼子酱不能再精制, 普通鱼子酱的原版取卵与刀具路线也不受影响(据 README 的开壳与加工小节).
- 腌肉 2 天, 中度变质仍可腌, 完全腐烂或已经腌过的肉不行; 腌制只延长保存, 不恢复新鲜度(据 ProcessingJob.cs:26、ProcessingJob.cs:94-101).
- 腌肉成品价值为原料价值 + 原料价值×2/5, 至少 1; 热量与鼠肉的朊病毒标记一起继承(据 ProcessingJob.cs:150-152、ProcessingJob.cs:299-306).
- 加工期间不能更换投入的原料, 完成后要先取走成品才能开下一批(据 BriningStation.cs:72、BriningStation.cs:116-119).
- 盐腌肉每 2 晚掉 1 点新鲜度, 生鲜原料每晚掉 3 点; 切片继承原料的新鲜度(据 Freshness.cs:190、Freshness.cs:200-220).

### 开壳产物

| 产物 | 概率 | 基础价 | 类型 |
| --- | --- | --- | --- |
| [[aq_empty_shell]] | 70% | 2 | 普通物品 |
| [[aq_pearl]] | 25% | 80 | 奢侈品 |
| [[aq_large_pearl]] | 5% | 600 | 奢侈品 |

(据 PearlLottery.cs:9、ExtensionItemDirectory.cs:23、ExtensionItemDirectory.cs:70-76)

### 腌制台配方

| 产物 | 投入 | 耗时 | 成品基础价 |
| --- | --- | --- | --- |
| [[aq_quality_caviar]] | 鱼子酱 1 + 食用盐 1 + 空罐头盒 1 | 2 天 | 480 |
| [[aq_salted_fish]] | 鱼尸或鱼肉片 1 + 食用盐 1 | 2 天 | 原料价值 + 原料价值×2/5 |
| [[aq_salted_rat]] | 鼠肉 1 + 食用盐 1 | 2 天 | 原料价值 + 原料价值×2/5 |

(据 CaviarRecipe.cs:5、ProcessingJob.cs:26、ProcessingJob.cs:108-130、ProcessingJob.cs:150、ProcessingProducts.cs:9)

### 新鲜度分档

新鲜度初始 13, 制成当天不掉, 之后生鲜每晚 −3; 盐腌肉每两晚 −1. 分档与效果:

| 新鲜度 | 状态 | 估价修正 | 限制 |
| --- | --- | --- | --- |
| 13 及以上 | 非常新鲜 | +15 | 无 |
| 8-12 | 新鲜 | 无 | 无 |
| 4-7 | 不新鲜 | −15 | 无 |
| 1-3 | 已变质 | −50 | 只能切片或腌制, 不能直接吃、投喂 |
| 0 | 完全腐烂 | 归零 | 变垃圾, 不能吃、投喂或加工 |

(据 Freshness.cs:22、Freshness.cs:257-281、Freshness.cs:297-328)

## 数值一览

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 开壳概率 | 空壳 70% / 普通珍珠 25% / 大珍珠 5% | 否 | 据 PearlLottery.cs:9-31 |
| 旧存档开壳概率 | 空壳 85% / 普通珍珠 15% / 大珍珠 1% | 否 | 据 PearlLottery.cs:12-15 |
| 珍珠基础价 | 空壳 2, 普通珍珠 80, 大珍珠 600 | 否 | 据 ExtensionItemDirectory.cs:23、ExtensionItemDirectory.cs:72 |
| 海贝开壳消耗 | 每次 1 只 | 否 | 据 ShellOpening.cs:170-193 |
| 精制鱼子酱耗时 | 2 天 | 否 | 据 CaviarRecipe.cs:5、ProcessingJob.cs:57-64 |
| 高级鱼子酱基础价 | 480 | 否 | 据 ProcessingProducts.cs:9 |
| 精制投入 | 鱼子酱 1 + 盐 1 + 空罐头盒 1 | 否 | 据 ProcessingJob.cs:108-117 |
| 腌肉耗时 | 2 天 | 否 | 据 ProcessingJob.cs:26 |
| 腌肉投入 | 鱼尸或鱼肉片或鼠肉 1 + 盐 1 | 否 | 据 ProcessingJob.cs:120-130 |
| 腌肉成品价值 | 原料价值 + 原料价值×2/5, 至少 1 | 否 | 据 ProcessingJob.cs:150、ProcessingJob.cs:301 |
| 腌制台槽位 | 1 个, 每枚金属锭 +1, 最多 4 | 否 | 据 BriningStation.cs:165-172、BriningStation.cs:198-209 |
| 腌制台售价 | 240 | 否 | 据 BriningStation.cs:226 |
| 生鲜腐败速度 | 每晚 −3, 初始 13 | 由新鲜度开关决定 | 据 Freshness.cs:22、Freshness.cs:190 |
| 盐腌肉腐败速度 | 每 2 晚 −1 | 由新鲜度开关决定 | 据 Freshness.cs:190 |
| 新鲜度设置 | 默认关闭 | 是, Mods 齿轮里的「启用食材新鲜度」 | 据 AquacultureSettings.cs:11 |

## 相关物品

- [[aq_sea_clam]] —— 完整海贝, 可开壳, 也能加 4 点生态活力.
- [[aq_empty_shell]] —— 空海贝壳, 开壳最常见的产物, 只能卖.
- [[aq_pearl]] —— 普通珍珠, 奢侈品, 基础价 80.
- [[aq_large_pearl]] —— 大珍珠, 奢侈品, 基础价 600.
- [[aq_quality_caviar]] —— 高级鱼子酱, 精制 2 天的成品, 基础价 480.
- [[aq_salted_fish]] —— 盐腌鱼肉, 保存期比生鲜长.
- [[aq_salted_rat]] —— 盐腌鼠肉, 保留原版鼠肉的风险标记.
- [[aq_salt]] —— 食用盐, 两种配方都要 1 份.
- [[aq_empty_can]] —— 空罐头盒, 只有精制鱼子酱要用.
- [[aq_brining_station]] —— 腌制台, 默认 1 槽, 最多 4 槽.
- [[aq_aquaculture_handbook]] —— 14 页图文手册, 腌制台上也能直接打开.

## 相关页面

- [捕鱼与养殖](aqua-fishing.html) —— 钓点、活鱼箱、养殖缸活力与高压舱.
- [Go Fishing! 水产养殖扩展](../mods/native_aquaculture_expansion.html) —— 本 mod 的导航页.
- [生产与经营](../sections/production-extensions.html) —— 本 mod 所在的分区.
- [安装攻略](../site/install-guide.html) —— 把 mod 放进 `Mods` 目录并启用.
