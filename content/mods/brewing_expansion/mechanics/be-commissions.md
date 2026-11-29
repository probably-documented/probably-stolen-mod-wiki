---
title: '委托与收藏（外环区委托机、盲盒、手办、磁带与节日物品）'
mod: brewing_expansion
---
*适用版本：酿酒拓展（brewing_expansion）v3.6.8.7*

店铺界面上固定挂着一台外环区委托机：每天开出几张酒类委托，从库存交成品酒，完成后领信用点、外环区声望和一批随机种子。同一间店的货架上另有一整排盲盒，开出种子、收藏酒、容器、手办、磁带与中秋主题物品；这些收藏多半不加属性，但手办与中秋装饰会加店铺吸引力。

## 触发条件

- 触发时机：委托在每天睡醒时刷新（`Orders.Day`），委托机跟着店铺界面一起生成，固定在界面上（据 Orders.cs:217-318；据 OrderTerminal.cs:341-380、OrderTerminal.cs:548-600）。
- 前置条件：委托机只在本 mod 单独提供时出现；装了香烟拓展就由那边的委托机统一接管，本 mod 不再另画一台（据 OrderTerminal.cs:196-205）。
- 接取限制：外环区声望要高于 −80；同时在办（未完成）的委托最多 5 张；每天最多接 6 张，声望低于或等于 −60 时只有 1 张（据 Orders.cs:29-41、Orders.cs:49-62）。
- 盲盒：在商店货架上按格出售，双击打开；开盒时物品必须归你所有、且放在有空间的地方，否则整盒不开、奖励回滚（据 RemainingConsumables.cs:202-280）。
- 手办与中秋装饰：持有即 +100 店铺吸引力，同款不叠加，放在收纳容器里也算（据 Figurines.cs:32-52；据 zh.csv 的 `be_midautumn_moon_fan_description` 等）。
- 节日限定：中秋盲盒每 5 天补一次货；赞赞果每次到店免费一颗，两颗可酿 100k 订阅纪念酒（据 FormalShop.cs:255-262、FormalShop.cs:287；据 BarrelWine.cs:145-147）。

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 出单 | 每天按声望给出 6 张或 1 张委托，第一张固定是普通委托 | 委托带委托人和一句来意（据 Orders.cs:183-215、Orders.cs:29-39） |
| 2. 接取 | 选中一张接取，立刻发一批种子到柜台，并记下截止日 | 接取同时把这张从当日列表移除（据 Orders.cs:320-364） |
| 3. 交货 | 从库存挑成品酒提交，逐瓶按当前真实估值累加 | 必须是已拥有、不在上锁容器里的酒，交一瓶扣一瓶（据 OrderSubmission.cs:10-21、OrderSubmission.cs:74-155） |
| 4. 完成 | 清单交满后状态转「已完成」，委托机亮「点击领取奖励」 | 声望不足或柜台没空位时不会自动结（据 OrderSubmission.cs:127-141；据 Orders.cs:389-404） |
| 5. 领奖 | 领奖时按「已提交估值 + 加成」付信用点、+5 外环区声望，种子送柜台 | 放不下的种子留在待领取清单，之后点「领取物品」（据 Orders.cs:424-486） |
| 6. 逾期 | 到期没交满就转「已逾期」，已交的酒不退；交满但没领奖的次日自动结算 | 逾期记录最多保留 10 条（据 Orders.cs:259-301） |
| 7. 开盲盒 | 双击盒子上架开盒，按盒种抽 1–2 件物品放进身边或库存 | 空间不够会回滚，盒子不消耗（据 RemainingConsumables.cs:165-186、RemainingConsumables.cs:202-280） |

规则要点：

- 委托稀有度只影响「第几张」：第一张必为普通，其余每张 60% 普通、30% 稀有、10% 珍稀（据 Orders.cs:185-190）。
- 普通委托固定点名 2 款酒各 1 瓶；其余普通委托在 1–4 行之间随机，每行 1–4 瓶。稀有与珍稀委托只写「最低稀有度」要求，2–4 瓶（据 Orders.cs:191-213）。
- 酒质另有门槛：委托人 0 与 2 只要求 3 分以上，其余委托人要求 5 分以上（据 WineOrder.cs:79-90）。
- 委托期限按稀有度给 5 / 3 / 2 天，截止日 = 接取日 + 天数 − 1，所以最后一天仍可交（据 WineOrder.cs:54-63；据 Orders.cs:341）。
- 奖励里的「加成」是固定信用点：300 / 500 / 800；同时发 4 / 6 / 10 颗种子，种子按稀有度权重抽（据 WineOrder.cs:54-77；据 Orders.cs:343-357）。
- 完成回执保留「本周与上一周」，更早的清掉；逾期未完成的委托不会扣声望，只没收已交的酒（据 Orders.cs:258、Orders.cs:259-272）。
- 二选一委托（两条方案完成任一即可）由香烟拓展那套委托数据提供，本 mod 自己生成的单子都是单方案（据 WineOrder.cs:17、WineOrder.cs:118-125）。
- 盲盒开出两颗种子时是同一个池里独立抽两次，可能重复；种子池按凡间／远来／情思／遗光四档（据 RemainingConsumables.cs:181-185）。
- 收藏酒共 12 款，只能从盲盒、活动或收藏获得，按可陈化物品登记；100k 订阅纪念酒反过来是明确不可陈化的（据 RemainingItems.cs:73-84、RemainingItems.cs:241-249；据 AnniversaryGifts.cs:9-30）。
- 磁带共 12 盘，捆绑包一次给全套，盘面画的是 mod 自带的 12 首曲子；歌单里另有 7 首作为商店背景音乐轮播（据 FormalMusic.cs:10-26；据 FormalShop.cs:22）。
- 手办 4 款各 +100 吸引力，重复持有同一款不再叠加；中秋的扇、灯、玉兔同样各 +100（据 Figurines.cs:8-14、Figurines.cs:32-52）。

### 盲盒一览

| 盲盒 | 标价 | 内容 | 权重／来源 |
| --- | --- | --- | --- |
| 凡间盲盒 | 70 | 两颗凡间种子 | 凡间池等概率（据 RemainingItems.cs:85；据 RemainingConsumables.cs:169） |
| 远来盲盒 | 150 | 两颗远来种子 | 远来池等概率（据 RemainingItems.cs:86；据 RemainingConsumables.cs:170） |
| 情思盲盒 | 520 | 两颗情思种子 | 情思池等概率（据 RemainingItems.cs:87；据 RemainingConsumables.cs:171） |
| 遗光盲盒 | 1200 | 两颗遗光种子 | 遗光池等概率（据 RemainingItems.cs:88；据 RemainingConsumables.cs:172） |
| 收藏酒盲盒 | 1600 | 一瓶收藏酒 | 12 款等概率（据 RemainingItems.cs:89；据 RemainingConsumables.cs:173） |
| 容器盲盒 | 1000 | 一件容器 | 25/15/5/5/30/15/5（据 RemainingItems.cs:90；据 RemainingConsumables.cs:175） |
| 手办盲盒 | 800 | 一款手办 | 4 款等概率（据 RemainingItems.cs:91；据 RemainingConsumables.cs:174） |
| 中秋盲盒 | 925 | 一件中秋物品 | 10/10/10/10/25/30/5（据 RemainingItems.cs:93；据 RemainingConsumables.cs:176） |
| 月团礼盒 | 0 | 一枚五仁月饼 | 固定（据 RemainingConsumables.cs:177） |
| xuxu 磁带捆绑包 | 700 | 全套 12 盘磁带 | 固定（据 RemainingItems.cs:92；据 RemainingConsumables.cs:178） |

## 数值一览

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 每日委托数 | 6 张；声望 ≤ −60 时 1 张 | 否 | 据 Orders.cs:29-39 |
| 同时可接委托 | 5 张 | 否 | 据 Orders.cs:49-62 |
| 接取声望下限 | > −80 | 否 | 据 Orders.cs:41 |
| 稀有度概率 | 普通 60%／稀有 30%／珍稀 10% | 否 | 据 Orders.cs:185-190 |
| 奖励加成 | 300 / 500 / 800 信用点 | 否 | 据 WineOrder.cs:54-61 |
| 委托期限 | 5 / 3 / 2 天 | 否 | 据 WineOrder.cs:54-63 |
| 奖励种子数 | 4 / 6 / 10 颗 | 否 | 据 WineOrder.cs:54-77 |
| 酒质门槛 | 委托人 0、2 为 3 分；其余 5 分 | 否 | 据 WineOrder.cs:79-90 |
| 完成声望 | +5 | 否 | 据 Orders.cs:440-446 |
| 逾期记录上限 | 10 条 | 否 | 据 Orders.cs:294 |
| 完成回执保留 | 本周与上一周 | 否 | 据 Orders.cs:258 |
| 手办吸引力 | 每款 +100，同款不叠加 | 否 | 据 Figurines.cs:32-52 |
| 收藏酒数量 | 12 款 | 否 | 据 RemainingItems.cs:73-84 |
| 磁带数量 | 12 盘 | 否 | 据 FormalMusic.cs:10-26 |
| 磁带基础价值 | 47 | 否 | 据 FormalMusic.cs:52 |
| 中秋盲盒补货间隔 | 5 天 | 否 | 据 FormalShop.cs:287 |
| 赞赞果补给 | 每次到店 1 颗 | 否 | 据 FormalShopLayout.cs:76、FormalShop.cs:285-287 |

## 相关物品

- [[be_low_blindbox]] —— 凡间盲盒，开两颗凡间种子。
- [[be_mid_blindbox]] —— 远来盲盒，开两颗远来种子。
- [[be_premium_blindbox]] —— 情思盲盒，开两颗情思种子。
- [[be_afterglow_blindbox]] —— 遗光盲盒，开两颗遗光种子。
- [[be_wine_blindbox]] —— 收藏酒盲盒，12 款收藏酒任一瓶。
- [[be_container_blindbox]] —— 容器盲盒，随机一件容器。
- [[be_figurine_blindbox]] —— 手办盲盒，随机一款手办。
- [[be_midautumn_blindbox]] —— 中秋盲盒，装饰、月华桂或玉兔怀袖。
- [[be_midautumn_mooncake_box]] —— 月团礼盒，开出一枚五仁月饼。
- [[be_xuxu_cassette_bundle]] —— xuxu 磁带捆绑包，一次给全套 12 盘。
- [[be_ichigo_figurine]] —— 黑崎一护，+100 店铺吸引力。
- [[be_rukia_figurine]] —— 朽木露琪亚，+100 店铺吸引力。
- [[be_uryu_figurine]] —— 石田雨龙，+100 店铺吸引力。
- [[be_iridium_sea_cucumber_figurine]] —— 铱星大海参，+100 店铺吸引力。
- [[be_music_cassette_9b23823d7fcbcfb2]] —— 弦间微风，放进磁带播放机即可播放。
- [[be_neon_dream_wine]] —— 霓虹残梦，12 款收藏酒之一。
- [[be_zanzan_fruit]] —— 赞赞果，两颗可酿 100k 订阅纪念酒。
- [[be_100k_anniversary_wine]] —— 100k 订阅纪念酒，不可陈化，只能留作纪念。

## 相关页面

- [商店与声望](be-shop.html) —— 盲盒在四十七的货架上卖，委托接取也看外环区声望。
- [种植与水培](be-planting.html) —— 盲盒开出的四档种子到这里下地。
- [酿酒与配方](be-brewing.html) —— 委托要交的成品酒与 12 款收藏酒都在这一页。
- [机器与自动化](be-machines.html) —— 磁带要放进播放机，种子要进孵化器。
- [酿酒拓展](../mods/brewing_expansion.html) —— mod 导航页，其余机制线从这里进入。
