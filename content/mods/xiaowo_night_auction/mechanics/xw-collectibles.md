---
title: '收藏与采购员(收集册, 电话预约与采购委托)'
mod: xiaowo_night_auction
---
*适用版本: 小窝竞拍之王(xiaowo_night_auction) v2.1.11*

收藏册把拍卖得来的东西变成长期目标: 四类合计 68 条, 集齐一类给 2000¢, 集齐全册给 5000¢; 采购员则负责把手里卖不掉的东西变现, 第 8 天起靠名片上的电话 4367 预约, 次日到店, 只收自己那一类, 收得越多, 送得越多, 预算与收购价就越高.

## 触发条件

- 收集册入口: 电话 4367 的「顾问 / 档案服务」→「藏品 / 商人档案」→「藏品收集册」, 四类各一个页签(据 AuctionPhone.cs:303-322; 据 AuctionController.cs:960-1030).
- 记录时机: 首次拥有, 在店里买进或卖出该物品时都会记一条; 在店铺界面另外每 600 次刷新扫一次已拥有的物品做兜底(据 AuctionCollection.cs:26-57; 据 AuctionCollectionPurchasePatch.cs:9-18; 据 AuctionCommissionSalePatch.cs:9-22).
- 名片与电话: 第 8 天起电话功能启用, 若还没有名片就由一位采购员上门介绍并给名片(2×1, 双击可拨打 4367)(据 AuctionPhoneRules.cs:5-12; 据 AuctionPhone.cs:90-93; 据 AuctionPhone.cs:127-139).
- 预约条件: 当前没有未兑现的预约, 且距上次预约已过够间隔天数; 预约次日到店(据 AuctionPhoneRules.cs:24-40; 据 AuctionPhone.cs:275-292).
- 委托条件: 电话功能启用后即可接, 一次只能有一单, 接单起 7 天内有效(据 AuctionCommissions.cs:46-64).

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 拍得货物 | 集装箱运回店里开箱, 藏品与普通货进提取区 | 这时候就记进收集册, 不用等集齐 |
| 2. 翻收集册 | 四类分页, 每页 8 件, 未发现的显示「???」并隐藏基础价值 | 已发现的显示名字与基础价值 |
| 3. 领分类奖励 | 一类 17 件全齐 → 2000¢ | 一次性, 领过按钮变灰 |
| 4. 领全册奖励 | 68 件全齐 → 5000¢ | 与分类奖励各自独立 |
| 5. 收名片 | 第 8 天一位采购员上门送名片 | 名片占格 2×1, 双击直接拨号 |
| 6. 电话预约 | 选医疗 / 奢侈 / 违禁 / 工程, 采购员次日到店 | 一次只能挂一笔; 再约间隔 3 天, 核心伙伴 2 天 |
| 7. 到店收货 | 采购员只收对应类别的标签货与该类藏品, 按原版议价成交 | 预算按关系档; 交易台上还能放礼物 |
| 8. 接采购委托 | 每周四类各一单, 把指定数量的货卖给对应采购员 | 返 20% 成交额, 上限 2000 / 2500 |

规则要点:

- 收集册记的是「经手过」而不是「现在还有」: 买到, 卖出, 以及持有后被扫描到都会留下记录, 卖掉不会把条目撤掉(据 AuctionCollection.cs:26-57).
- 每类 17 件 = 7 件藏品 + 10 件本 mod 新增的普通货; 分类奖励看的是 17 件全满, 不是把 7 件藏品收齐就行(据 AuctionExclusiveCatalog.cs:243-246; 据 AuctionNewItems.cs:9-48).
- 藏品与普通货都分 1-3 级, 等级受竞拍场次限制: 新手场只出 1 级, 中级到 2 级, 高级到 3 级(据 AuctionLootRules.cs:44-46).
- 四位采购员各有分工: 夜拍医疗采购员收医疗用品, 夜拍藏品经纪收奢侈品与酒, 夜拍黑市掮客收违禁品与武器, 夜拍工程承包商收设备 / 模组 / 材料; 黑市掮客按原版黑市派系处理(据 AuctionMerchants.cs:97-146; 据 AuctionMerchants.cs:185-205).
- 收购预算与加成随累计赠礼分四档: 未建立合作 10 万 / 熟客 12 万 / 合作伙伴 15 万 / 核心伙伴 20 万, 收购价对应 +0 / +3% / +6% / +10%(据 AuctionMerchantRules.cs:7-51).
- 赠礼要把物品放上称重交易台再点「检查赠礼」; 只收对应类别, 可出售, 非容器 / 背包 / 名片 / 集装箱的自有物品, 累计值按当前估价算, 满级后不再收礼(据 AuctionMerchantRelations.cs:155-175; 据 AuctionMerchantRelations.cs:197-270).
- 四类关系独立培养, 没有每日衰减; 但只有采购员在店时才能送礼, 平时给不了(据 zh.csv:238; 据 AuctionMerchantRelations.cs:177-195).
- 预约一次只能挂一笔, 已有预约时再拨只会告诉你到店日; 到期后你回店时采购员就进店, 过了日子也不会自动取消(据 AuctionPhone.cs:262-301; 据 AuctionPhoneRules.cs:24-40).
- 采购委托每周按四类各生成一单, 同一周同一类别只有一单; 普通单要 3-5 件且每件均价至少 100¢, 第 3, 6, 9… 周换成「指定 1 件一级物品」的单(据 AuctionCommissions.cs:18-44; 据 AuctionOrderRules.cs:52-60).
- 委托只认卖给对应采购员的成交, 卖给别人, 或同一件物品重复提交都不计数; 取消之后本周这一单不能重新接(据 AuctionCommissions.cs:96-112; 据 AuctionCommissions.cs:87-94).
- 同一条电话里还能买「拍卖行顾问」, 但它只降低竞拍情报费, 不会替你预约采购员(据 AuctionNightMarket.cs:255-289).

## 数值一览

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 收集册总条目 | 68 件(四类各 17) | 否 | 据 AuctionExclusiveCatalog.cs:243-246; 据 AuctionNewItems.cs:9-48 |
| 每类组成 | 7 件藏品 + 10 件普通货 | 否 | 据 AuctionExclusiveCatalog.cs:192-222; 据 AuctionNewItems.cs:9-48 |
| 藏品等级与基础价值 | 1-3 级, 1100-68000¢ | 否 | 据 AuctionExclusiveCatalog.cs:194-221 |
| 普通货基础价值 | 80-56000¢ | 否 | 据 AuctionNewItems.cs:9-48 |
| 收集册分页 | 每页 8 件 | 否 | 据 AuctionController.cs:982-1008 |
| 分类奖励 | 2000¢, 每类一次 | 否 | 据 AuctionCollection.cs:103-117; 据 zh.csv:432 |
| 全册奖励 | 5000¢, 一次 | 否 | 据 AuctionCollection.cs:112; 据 zh.csv:251 |
| 名片到手日 | 第 8 天 | 否 | 据 AuctionPhoneRules.cs:5-12; 据 AuctionPhone.cs:90-93 |
| 名片占格 | 2×1 | 否 | 据 AuctionPhone.cs:127-139 |
| 预约到店 | 次日 | 否 | 据 AuctionPhone.cs:283-290 |
| 再预约间隔 | 3 天; 核心伙伴 2 天 | 否 | 据 AuctionMerchantRules.cs:53-60; 据 AuctionPhone.cs:286-287 |
| 采购员预算 | 100000 / 120000 / 150000 / 200000 | 否 | 据 AuctionMerchantRules.cs:42-51 |
| 关系档门槛(累计赠礼) | 3000 / 10000 / 25000 | 否 | 据 AuctionMerchantRules.cs:7-29 |
| 收购加成 | +3% / +6% / +10% | 否 | 据 AuctionMerchantRules.cs:31-40 |
| 委托件数 | 3-5 件; 指定藏品单 1 件 | 否 | 据 AuctionCommissions.cs:27-40 |
| 委托返点 | 成交额 20%, 上限 2000(藏品单 2500) | 否 | 据 AuctionOrderRules.cs:34-40; 据 AuctionCommissions.cs:31-39 |
| 委托期限 | 接单日 + 6 天 | 否 | 据 AuctionCommissions.cs:60 |
| 委托单价门槛 | 每件均价至少 100¢ | 否 | 据 AuctionOrderRules.cs:52-60 |
| 顾问价格与时长 | 80 / 250 / 900, 3 天(含当天) | 否 | 据 AuctionNightMarketRules.cs:95-112 |

## 相关物品

- [[xiaowo_auction_phone_card]] —— 夜间拍卖行名片, 号码 4367, 占格 2×1.
- [[xiaowo_auction_hemostatic_foam]] —— 医疗类一级藏品, 医疗箱里最便宜的那档.
- [[xiaowo_auction_pocket_watch]] —— 奢侈类一级藏品, 藏品经纪会收.
- [[xiaowo_auction_forged_pass]] —— 违禁类一级藏品, 能开原版钥匙卡锁箱, 剩余 10 次.
- [[xiaowo_auction_bearing_set]] —— 工程类一级藏品, 工程承包商的最低价目标.
- [[xiaowo_auction_orbital_watch]] —— 奢侈类二级藏品, 中级场才出.
- [[xiaowo_auction_coilgun]] —— 违禁类二级藏品, 中级场才出.
- [[xiaowo_auction_microreactor]] —— 工程类二级藏品, 中级场才出.
- [[xiaowo_auction_organ_matrix]] —— 医疗类三级藏品, 只有高级场可能出.

## 相关页面

- [竞拍与货物](xw-auction.html) —— 箱子怎么拍, 货怎么来, 藏品与普通货的源头.
- [小窝竞拍之王](../mods/xiaowo_night_auction.html) —— mod 导航页, 收录内容与版本说明.
- [物品检索器](../search.html) —— 按物品 ID 查 68 条收集册条目的完整数据.
