---
title: '铁血工造与人形来访'
mod: deep_space_armory
---

*适用版本: 深空前线：可能是铁血工造(deep_space_armory) v1.5.5*

铁血工造是一套独立的阵营声望, 外加 13 名会上门的人形. 谁来店里由三套规则叠出来: 固定周表、每人独立的自然到访概率、以及招牌挂在展示柜时的保底. 到访与交易涨好感, 声望到档位解锁特权, 好感满 100 才能用誓约之证.

## 触发条件

- 触发时机: 每天开门结算时依次跑固定周表、剧情排期、计量官电话与自然到访(据 Suppliers.cs:2614-2712; 据 NaturalVisits.cs:68-153).
- 前置条件: 自然池不设声望门槛, 声望 0 也能摇到人; 声望 20 的「铁血伙伴」实际额外效果是建筑师开始按周表上门(据 NaturalVisits.cs:32-42; 据 Suppliers.cs:2655-2662).
- 概率与判定: 自然池每人独立投骰, 默认概率 10% 到 4% 不等, 可在模组设置里逐项改到 0 到 100(据 NaturalVisits.cs:51-65; 据 ModSettings.cs:13-15; 据 ModSettings.cs:123).
- 概率与判定: 展示柜里摆着某人形收购的物品时, 她的当天概率 +10 个百分点, 封顶 100(据 NaturalVisits.cs:22; 据 NaturalVisits.cs:155-189).
- 概率与判定: 招牌挂在展示柜时, 一个都没摇到的日子保底来一位(据 NaturalVisits.cs:110-125).
- 例外: 教程进行期间铁血访客不排队, 避免挤掉导师(据 README.txt:83).

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 固定周表 | 按开店天数对 7 取余: 余 2 代理人, 余 3 建筑师(需声望 20), 余 4 破坏者 | 声望 -40 以下时各有一半概率跳过(据 Suppliers.cs:2646-2653; 据 Suppliers.cs:2704-2712) |
| 2. 剧情排期 | 白烨戈、刽子手、计量官等按剧情阶段单独入队 | 剧情访客当天不可放走或逮捕(据 Suppliers.cs:567-611) |
| 3. 白烨戈投骰 | 店里有值钱的酒时 75% 概率上门 | 最好的酒超过 120, 或酒类总值不低于 240(据 Suppliers.cs:2690; 据 Suppliers.cs:431-439) |
| 4. 计量官电话 | 第 5 天首次上门留下号码, 之后按下单日送货 | 送货当天由她本人送到柜台(据 MetrologyPhone.cs:564-573; 据 MetrologyPhone.cs:247-263) |
| 5. 自然投骰 | 7 名自然池人形各自 Roll 一次, 命中就入队 | 展示柜加成在这里结算(据 NaturalVisits.cs:86-108) |
| 6. 招牌兜底 | 全都没中且招牌在展示柜时, 按权重抽一位保底 | 权重就是各自的到访概率(据 NaturalVisits.cs:200-225) |
| 7. 截断队列 | 洗牌后按每日上限截断, 超出的丢掉 | 默认上限 2, 可设 1 到 4(据 NaturalVisits.cs:126-147) |
| 8. 到店 | 人形进柜台, 按收购或出售意图走对话 | 收购类看预算与收购标签(据 Suppliers.cs:513-566) |
| 9. 加好感 | 到访 +5, 交易按声望增量的 3 倍加 | 每人每天最多 20, 好感上限 100(据 CodexProgress.cs:22; 据 CodexProgress.cs:294; 据 AffinityTradePatch.cs:23) |
| 10. 声望与誓约 | 声望到档位解锁特权; 好感 100 且可誓约的人形能收下誓约之证 | 誓约后生成一张对应人形的证书(据 IronbloodFaction.cs:23-81; 据 OathService.cs:130-150) |

规则要点:

- 自然池只有 7 人: 刽子手、入侵者、衔尾蛇、法官、喙、稻草人、炼金术士; 其余人形走固定周表或剧情(据 NaturalVisits.cs:51-65).
- 旧版的轮换池仍在 `IronbloodRotating.cs` 里, 但 1.5.5 没有任何调用点; 实际在跑的是自然池与固定周表(据 IronbloodRotating.cs:131; 据 IronbloodRotating.cs:168; 据 Suppliers.cs:2699).
- 自然池的命中结果是先洗牌再按上限截断, 所以同一天摇中三人也只留前两位(据 NaturalVisits.cs:126-147).
- 入侵者在第 3 天有首次保底; 炼金术士在卖掉违禁品后的次日必来(据 Suppliers.cs:2664-2678).
- 计量官距上次电话联系满 3 天后, 开始每天 +10% 概率上门推销, 封顶 100%(据 MetrologyPhone.cs:531-548).
- 收购预算随天数涨: 代理人 800 + 天数×20, 建筑师 500 + 天数×10, 法官 500 + 天数×10, 炼金术士 400 + 天数×15, 入侵者 350 + 天数×15, 白烨戈取 1000 与 400 + 天数×15 的较大值(据 Suppliers.cs:532; 据 Suppliers.cs:1237; 据 Suppliers.cs:1470; 据 Suppliers.cs:743; 据 Suppliers.cs:798; 据 Suppliers.cs:876).
- 批发比例: 破坏者 15, 代理人在送货模式下 100(据 Suppliers.cs:653; 据 Suppliers.cs:533-536).
- 声望 -100 会触发一次暗杀并直接结束本局(据 Suppliers.cs:2714-2718; 据 Suppliers.cs:284-291).
- 可以誓约的只有代理人、破坏者、白烨戈、刽子手四人; 刽子手还要先走完第 5 章(据 OathService.cs:13; 据 OathService.cs:42-53).
- 刽子手 A 结局后也可以把誓约之证直接用在 Q 版小人上(据 OathContent.cs:21-29).

### 谁会来, 怎么来

| 人形 | 到访条件 | 交易内容 | 来源 |
| --- | --- | --- | --- |
| 代理人 | 每 7 天余 2 固定 | 枪、弹匣、识别卡、违禁品 | 据 Suppliers.cs:2704-2712 |
| 破坏者 | 每 7 天余 4 固定 | 零件、材料与上锁箱 | 据 Suppliers.cs:2646-2653 |
| 建筑师 | 每 7 天余 3, 需声望 20 | 弹药与材料 | 据 Suppliers.cs:2655-2662; 据 Suppliers.cs:1221-1232 |
| 白烨戈 | 有值钱的酒时 75% | 酒、成瘾品、香烟 | 据 Suppliers.cs:2690; 据 Suppliers.cs:867-874 |
| 稻草人 | 自然池 6% | 未来事件情报 25、治安部搜查情报 50 | 据 NaturalVisits.cs:64; 据 Suppliers.cs:1732-1774 |
| 刽子手 | 自然池 10% | 识别卡、治安部装备、生肉, 可批发 | 据 NaturalVisits.cs:51; 据 Suppliers.cs:1776-1791 |
| 衔尾蛇 | 自然池 9% | 系统模组 | 据 NaturalVisits.cs:61; 据 Suppliers.cs:1365-1378 |
| 法官 | 自然池 8% | 能量电池, 顺带送空电池 | 据 NaturalVisits.cs:62; 据 Suppliers.cs:1442-1497 |
| 喙 | 自然池 8% | 50 信用点搭车 | 据 NaturalVisits.cs:63; 据 BeakRide.cs:97; 据 BeakRide.cs:137-150 |
| 入侵者 | 自然池 6%, 第 3 天保底 | 奢侈品与磁带, 首见送铁血灯牌 | 据 NaturalVisits.cs:60; 据 Suppliers.cs:2664-2669 |
| 炼金术士 | 自然池 4%, 卖违禁品后次日 | 毒药、成瘾品、近战武器 | 据 NaturalVisits.cs:65; 据 Suppliers.cs:709-764 |
| 计量官 | 第 5 天首次, 之后电话与送货 | 送货与电话订货 | 据 MetrologyPhone.cs:38; 据 MetrologyPhone.cs:564-573 |
| 猎手 | 采购单到期时上门 | 采购单的货 | 据 Suppliers.cs:1302-1314 |

## 数值一览

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 自然池人数 | 7 | 否 | 据 NaturalVisits.cs:51-65 |
| 刽子手自然概率 | 10% | 可在设置里改, 0 到 100 | 据 ModSettings.cs:15; 据 ModSettings.cs:123 |
| 入侵者自然概率 | 6% | 可在设置里改, 0 到 100 | 据 ModSettings.cs:15; 据 ModSettings.cs:123 |
| 衔尾蛇自然概率 | 9% | 可在设置里改, 0 到 100 | 据 ModSettings.cs:15; 据 ModSettings.cs:123 |
| 法官自然概率 | 8% | 可在设置里改, 0 到 100 | 据 ModSettings.cs:15; 据 ModSettings.cs:123 |
| 喙自然概率 | 8% | 可在设置里改, 0 到 100 | 据 ModSettings.cs:15; 据 ModSettings.cs:123 |
| 稻草人自然概率 | 6% | 可在设置里改, 0 到 100 | 据 ModSettings.cs:15; 据 ModSettings.cs:123 |
| 炼金术士自然概率 | 4% | 可在设置里改, 0 到 100 | 据 ModSettings.cs:15; 据 ModSettings.cs:123 |
| 展示柜概率加成 | +10 个百分点 | 否 | 据 NaturalVisits.cs:22; 据 NaturalVisits.cs:180 |
| 每日自然访客上限 | 2 | 可在设置里改, 1 到 4 | 据 ModSettings.cs:67-86; 据 ModSettings.cs:131 |
| 招牌保底 | 未摇到人时保底一位 | 否 | 据 NaturalVisits.cs:110-125 |
| 到访好感 | +5, 每日最多 20 | 否 | 据 CodexProgress.cs:294; 据 CodexProgress.cs:270-277 |
| 交易好感倍率 | 声望增量的 3 倍 | 否 | 据 AffinityTradePatch.cs:23 |
| 好感上限 | 100 | 否 | 据 CodexProgress.cs:192-195 |
| 誓约好感门槛 | 100 | 否 | 据 OathService.cs:81; 据 OathService.cs:115 |
| 可誓约人数 | 4 | 否 | 据 OathService.cs:13 |
| 声望档位 | +20 / +40 / +60 / +80 / +100 / +200 | 否 | 据 IronbloodFaction.cs:23-66 |
| 负声望档位 | -40 / -100 | 否 | 据 IronbloodFaction.cs:67-80 |
| 计量官首次到访 | 第 5 天 | 否 | 据 MetrologyPhone.cs:38; 据 MetrologyPhone.cs:564 |
| 计量官推销概率 | 距上次联系满 3 天后每天 +10% | 否 | 据 MetrologyPhone.cs:531-548 |
| 喙的搭车价 | 50 | 否 | 据 BeakRide.cs:97; 据 BeakRide.cs:140-144 |

### 声望特权

| 声望 | 特权 | 来源 |
| --- | --- | --- |
| +20 | 铁血伙伴(文案: 放开其他人形的来访) | 据 IronbloodFaction.cs:27-31; 据 Suppliers.cs:2655-2662 |
| +40 | 铁血指定合作商, 她卖的东西成交价 -10% | 据 IronbloodFaction.cs:34-38; 据 Suppliers.cs:381-387 |
| +60 | 铁血的伙伴, 每天多两名客人 | 据 IronbloodFaction.cs:41-45; 据 Suppliers.cs:2719-2736 |
| +80 | 铁血的庇护, 治安部证据积累变慢 | 据 IronbloodFaction.cs:48-52 |
| +100 | 铁血的窝, 收一份铁血工造的秘密礼物 | 据 IronbloodFaction.cs:55-59 |
| +200 | 随叫随到, 可指定人形次日到访 | 据 IronbloodFaction.cs:62-66 |
| -40 | 敌对人类认定, 店铺会遭破坏 | 据 IronbloodFaction.cs:69-73 |
| -100 | 人类渣滓, 铁血发起一次暗杀 | 据 IronbloodFaction.cs:76-80 |

- 随叫随到一次只能预约一人, 且当天要有空档; 没见过的、剧情进行中的都会被拒绝(据 Suppliers.cs:2389-2416).
- 声望 +40 还会再送一张铁血工造二级权限芯片, 只送一次(据 Suppliers.cs:299-319).

## 相关物品

- [[gw_item_ironblood_sign]] —— 铁血灯牌, 挂展示柜后每天都保底来一位.
- [[gw_oath_token]] —— 誓约之证, 好感 100 时在柜台或对 Q 版小人使用.
- [[gw_oath_certificate]] —— 誓约证书, 誓约后送到店里, 不可出售.
- [[gw_metrology_card]] —— 计量官的便签, 上面写着号码 7714.
- [[gw_terminal]] —— 铁血通讯终端, 图鉴、委托、服务与采购都在里面.
- [[gw_gift_ironblood]] —— 铁血心意礼包, 声望 +100 后由代理人送到柜台.
- [[gw_chibi_executioner]] —— 刽子手 Q 版小人, 可以承接 A 结局后的誓约.
- [[gw_whiskey_jack]] —— 杰克丹尼威士忌, 也是白烨戈第一章的礼物.

## 相关页面

- [枪械、弹匣与配件](ds-armory-guns.html) —— 代理人与刽子手交易的主要品类.
- [制造与打印](ds-armory-craft.html) —— 权限芯片与芯片开发委托的落点.
- [军备箱、盲盒与收藏](ds-armory-loot.html) —— 誓约之证、兵蚁与礼包的实物说明.
- [深空前线：可能是铁血工造](../mods/deep_space_armory.html) —— mod 导航页.
