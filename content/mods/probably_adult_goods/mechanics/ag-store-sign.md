---
title: 商店扩展与招牌客人
mod: probably_adult_goods
---
*适用版本:可能是成人用品(probably_adult_goods)v1.1.3(据数据 probably_adult_goods.json 的 version)*

这个 mod 把成人用品接进商店循环:一块灯牌放进展示柜,就会招来兜售成人用品的供货商;展示柜里的成人用品总值决定来哪一档买家。除此之外,它还会往原版商人的货架上补货,并加入四条报摊事件。所有内容只在 mod 启用时生效(开关为 `ModEntry.ContentActive`,据 ModEntry.cs:37)。

## 触发条件

- 触发时机:展示柜每次生成客人预测或客人时。灯牌必须放在展示柜内(判定为 `ShowcaseHelper.IsShowcaseContainItemById("sign_adult_goods")`,据 Patch_ShowcasePrediction.cs:11);买家则读取展示柜中 `ADULT_PRODUCT` 类型的总值(据 Patch_ShowcaseCustomer.cs:15)。
- 前置条件:灯牌本身被标记为展示柜特殊物品,并带有 `ADULT_PRODUCT` 类型(据 ItemRegistry.cs:86-87)。买家只有在展示柜里的成人用品总值达到门槛时才会出现(据 ShowcaseClients.cs:308-322)。
- 概率与判定:灯牌在展示柜里时,客人预测列表会追加一条权重 75 的供货商条目(据 Patch_ShowcasePrediction.cs:15;同值的 `SignChance` 常量见 ShowcaseClients.cs:9)。供货商三选一按声望权重抽取(据 ShowcaseClients.cs:120-126),买家按总值门槛 1 / 145 / 300 分档,最高档还要等到第 14 天(据 ShowcaseClients.cs:310-318)。

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 上架灯牌 | 玩家没有灯牌时,系统把灯牌加入直售表 | 方法为 `AddDirectSellingItemToTable`(据 ShowcaseClients.cs:49-52) |
| 2. 放进展示柜 | 灯牌作为展示柜特殊物品参与客人预测 | 预测中追加 `sign_adult_goods` 条目,权重 75(据 Patch_ShowcasePrediction.cs:11-15) |
| 3. 抽供货商 | 从供货商、黑市皮条客、上层区代购中按权重选一个 | 三个权重都受声望影响,代购固定 45(据 ShowcaseClients.cs:118-126) |
| 4. 开场进货 | 卖家对话结束后执行进货,把货塞进本次可售清单 | 进货总价受预算上限约束(据 ShowcaseClients.cs:208-218、220-268) |
| 5. 买家到店 | 展示柜的成人用品总值决定买家档位,替换掉一个普通日用品顾客 | 只替换类型为 `HOUSEHOLD_GOOD` 的条目(据 Patch_ShowcaseCustomer.cs:21-28) |

规则要点:

- 买家不需要灯牌:判定只看展示柜里 `ADULT_PRODUCT` 的总值(据 Patch_ShowcaseCustomer.cs:15)。灯牌自身也带 `ADULT_PRODUCT` 类型、价值 150(据 ItemRegistry.cs:85-87),它是否计入这个总值取决于游戏 `ShowcaseHelper.GetTypeTotalValue` 的实现,待确认。
- 供货商全部是批发型客人(`isOfferWholesale = true`),见面后由对话结束动作触发进货(据 ShowcaseClients.cs:202、208-218)。
- 三类买家只买 `ADULT_PRODUCT`(据 ShowcaseClients.cs:301)。
- 展示柜客人预测被清空时,mod 也会清掉暂存的卖家选择,避免下次沿用旧结果(据 Patch_ShowcaseClearSellerPick.cs:5-11、ShowcaseClients.cs:152-155)。

## 灯牌与三类供货商

[[sign_adult_goods]] 是 2×2 的展示柜道具,售价 150(据 ItemRegistry.cs:85;尺寸据数据 probably_adult_goods.json 的 sign_adult_goods 条目)。它的物品说明就是「摆在展示柜里,会招来兜售成人用品的商人」(据 ProbablyAdultGoods.Localization.zh.csv:147)。玩家没有这块灯牌时,系统会把它加进直售表,不用自己找货源(据 ShowcaseClients.cs:45-52)。

三类供货商都由 `StoreClientListDict.storeClientDict` 注册(据 ShowcaseClients.cs:21-26),抽取权重与交易参数如下:

| 客人 | ID | 抽取权重 | 批发参数 | 进货预算 |
| --- | --- | --- | --- | --- |
| 成人用品供货商 | `adult_goods_seller` | 15 + min(22, 下层声望 / 8) | -15 ~ -25(随机) | 400 |
| 黑市皮条客 | `adult_goods_thief` | 1 + min(6, 黑市声望 / 15) | -10 ~ -20(随机) | 600 |
| 上层区代购 | `adult_goods_broker` | 45 | -5 ~ -12(随机) | 1500 |

来源:权重见 ShowcaseClients.cs:123-125;批发参数见 ShowcaseClients.cs:161、170、179;预算见 ShowcaseClients.cs:222、241、257;显示名见 ProbablyAdultGoods.Localization.zh.csv:148、156、159。`wholesaleDiscount` 以负值记录,具体的最终结算效果待补充。

进货时,每个标签按概率各进 1 件,预算按已花金额递减:

- 成人用品供货商:普通假阳具 100%,其余按 `25 + max(-15, 下层声望 / 2)` 的档位抽取肛塞、避孕套、电动玩具、飞机杯、幻龙与 BDSM 用品(据 ShowcaseClients.cs:226-235)。
- 黑市皮条客:普通假阳具 100%,其余按 `60 + max(-20, 黑市声望 / 2)` 抽取肛塞、电动玩具、飞机杯与幻龙,货物带赃物标记(据 ShowcaseClients.cs:245-251)。
- 上层区代购:幻龙 100% 再按 `40 + max(-10, 上层声望 / 2)` 追加幻龙,另按比例抽飞机杯与电动玩具(据 ShowcaseClients.cs:261-266)。

商人渠道会排除散装避孕套和 `box_condom_001`,避免供货商直接卖零售小包(据 ItemCatalog.cs:207)。

## 三类买家

买家不靠灯牌,而是看展示柜里 `ADULT_PRODUCT` 的总值。判定顺序是从高到低,命中哪档就用哪档(据 ShowcaseClients.cs:308-322):

| 客人 | ID | 触发条件 | 预算 | 阵营 |
| --- | --- | --- | --- | --- |
| 下层区买家 | `adult_goods_buyer_lower` | 成人用品总值 ≥ 1 | 80 + 随机 0~70 + 天数 / 2 | 下层 |
| 中层区买家 | `adult_goods_buyer_mid` | 成人用品总值 ≥ 145 | 145 + 随机 0~155 + 天数 | 下层 |
| 上层区采买仆从 | `adult_goods_buyer` | 成人用品总值 ≥ 300 且天数 ≥ 14 | 500 + 随机 0~150 + 天数 | 上层 |

来源:门槛与第 14 天限制见 ShowcaseClients.cs:310-318;预算见 ShowcaseClients.cs:272、277、282;阵营见 ShowcaseClients.cs:272、277、282;显示名见 ProbablyAdultGoods.Localization.zh.csv:162、165、151。买到的东西按成人用品标签计价,买家预算会随开店天数增长。

买家出现时会顶掉预测列表里的一个普通日用品顾客条目,把类型一并改成 `ADULT_PRODUCT`(据 Patch_ShowcaseCustomer.cs:21-28)。

## 原版商人补货

除了招牌客人,mod 还用 Harmony 补丁挂在原版商人的进货函数后面,把成人用品塞进货架(据 MerchantStock.cs:106-126 与六个 Patch_Add*.cs):

| 补货钩子 | 货架 | 进货概率 | 尝试次数 |
| --- | --- | --- | --- |
| `AddScavGeneralStock` | 拾荒者杂货 | 8 | 2 |
| `AddScavHouseholdStock` | 拾荒者日用品 | 25 + max(-15, 下层声望 / 2) | 2 |
| `AddScavMedStock` | 拾荒者医疗 | 25 + max(-15, 下层声望 / 2) | 1 |
| `AddThiefHouseholdStock` | 黑市日用品 | 25 + max(-15, 黑市声望 / 2) | 2 |
| `AddThiefMedStock` | 黑市医疗 | 50 + max(-25, 黑市声望 / 2) | 1 |
| `AddThiefLuxuryStock` | 黑市奢侈品 | 10 + max(-5, 黑市声望 / 5) + 8 | 2 |

来源:概率与次数见 MerchantStock.cs:103、54、64、59、86;钩子名见对应 Patch_Add*.cs 的 `HarmonyPatch` 行。每次只进 1 件,标签按权重表抽取(权重表见 MerchantStock.cs:9-50)。

## 报摊事件

mod 还会往报纸事件池加入四条成人用品事件,注册一次后按标识去重(据 EventRegistration.cs:20-33):

| 事件 ID | 报纸标题 | 蓝图权重 | 持续天数 | 冷却 | 议价参数 |
| --- | --- | --- | --- | --- | --- |
| `adult_goods_clinic_dump` | 临期计生物资涌入黑市! | 12 | 1~3 | 3 | -50 |
| `adult_goods_upper_purge` | 上层个人护理存货回流下层 | 10 | 1~2 | 3 | -50 |
| `adult_goods_clinic_shortage` | 卫生站计生柜台断供! | 12 | 1~3 | 3 | +50 |
| `adult_goods_upper_buyout` | 上层私人舱集中补货 | 10 | 1~2 | 3 | +50 |

来源:权重见 EventRegistration.cs:29-32;持续天数见 EventRegistration.cs:52、73、94、115;冷却见 EventRegistration.cs:54、75、96、117;议价参数见 EventRegistration.cs:58、79、100、121;标题见 ProbablyAdultGoods.Localization.zh.csv:124、127、130、133。四条事件的 `importance` 都是 3(据 EventRegistration.cs:53、74、95、116),彼此按 `imcompatibleEvents` 互斥。议价参数的正负号如何换算成最终价格,待补充。

## 数值一览

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 灯牌售价 | 150 | 否 | 据 ItemRegistry.cs:85 |
| 灯牌尺寸 | 2×2 | 否 | 据数据 probably_adult_goods.json |
| 招牌条目权重 | 75 | 否 | 据 Patch_ShowcasePrediction.cs:15 |
| `SignChance` 常量 | 75 | 否 | 据 ShowcaseClients.cs:9 |
| 成人用品供货商抽取权重 | 15 + min(22, 下层声望 / 8) | 否(随声望) | 据 ShowcaseClients.cs:123 |
| 黑市皮条客抽取权重 | 1 + min(6, 黑市声望 / 15) | 否(随声望) | 据 ShowcaseClients.cs:124 |
| 上层区代购抽取权重 | 45 | 否 | 据 ShowcaseClients.cs:125 |
| 成人用品供货商批发参数 | -15 ~ -25 | 否(随机) | 据 ShowcaseClients.cs:161 |
| 黑市皮条客批发参数 | -10 ~ -20 | 否(随机) | 据 ShowcaseClients.cs:170 |
| 上层区代购批发参数 | -5 ~ -12 | 否(随机) | 据 ShowcaseClients.cs:179 |
| 成人用品供货商进货预算 | 400 | 否 | 据 ShowcaseClients.cs:222 |
| 黑市皮条客进货预算 | 600 | 否 | 据 ShowcaseClients.cs:241 |
| 上层区代购进货预算 | 1500 | 否 | 据 ShowcaseClients.cs:257 |
| 成人用品供货商进货档位 | 25 + max(-15, 下层声望 / 2) | 否(随声望) | 据 ShowcaseClients.cs:226 |
| 黑市皮条客进货档位 | 60 + max(-20, 黑市声望 / 2) | 否(随声望) | 据 ShowcaseClients.cs:245 |
| 上层区代购进货档位 | 40 + max(-10, 上层声望 / 2) | 否(随声望) | 据 ShowcaseClients.cs:261 |
| 下层区买家门槛 | 成人用品总值 ≥ 1 | 否 | 据 ShowcaseClients.cs:318 |
| 中层区买家门槛 | 成人用品总值 ≥ 145 | 否 | 据 ShowcaseClients.cs:314 |
| 上层区买家门槛 | 成人用品总值 ≥ 300 且天数 ≥ 14 | 否 | 据 ShowcaseClients.cs:310 |
| 下层区买家预算 | 80 + 随机 0~70 + 天数 / 2 | 否(随机) | 据 ShowcaseClients.cs:272 |
| 中层区买家预算 | 145 + 随机 0~155 + 天数 | 否(随机) | 据 ShowcaseClients.cs:277 |
| 上层区买家预算 | 500 + 随机 0~150 + 天数 | 否(随机) | 据 ShowcaseClients.cs:282 |
| 原版杂货商补货概率 | 8 | 否 | 据 MerchantStock.cs:103 |
| 原版拾荒者日用品补货概率 | 25 + max(-15, 下层声望 / 2) | 否(随声望) | 据 MerchantStock.cs:54 |
| 原版黑市日用品补货概率 | 25 + max(-15, 黑市声望 / 2) | 否(随声望) | 据 MerchantStock.cs:59 |
| 原版黑市医疗补货概率 | 50 + max(-25, 黑市声望 / 2) | 否(随声望) | 据 MerchantStock.cs:64 |
| 原版黑市奢侈品补货概率 | 10 + max(-5, 黑市声望 / 5) + 8 | 否(随声望) | 据 MerchantStock.cs:69、86 |
| 报摊事件蓝图权重 | 12 / 10 / 12 / 10 | 否 | 据 EventRegistration.cs:29-32 |
| 报摊事件持续天数 | 1~3 / 1~2 / 1~3 / 1~2 | 否(随机) | 据 EventRegistration.cs:52、73、94、115 |
| 报摊事件冷却 | 3 | 否 | 据 EventRegistration.cs:54、75、96、117 |
| 报摊事件议价参数 | -50 / -50 / +50 / +50 | 否 | 据 EventRegistration.cs:58、79、100、121 |
| 报摊事件重要度 | 3 | 否 | 据 EventRegistration.cs:53、74、95、116 |

## 相关物品

- [[sign_adult_goods]] —— 放进展示柜后招来三类成人用品供货商
- [[dragon_collection_case]] —— 可升级的成人用品收藏柜,店主会按配置上限补到货架上
- [[dragon_display_case]] —— 九格幻龙陈列盒,同样由店主补货
- [[condom_001]] —— 避孕套,供货商与黑市货架的常备品类
- [[fantasy_dragon_1]] —— 幻龙系列,上层区代购的主推进货
