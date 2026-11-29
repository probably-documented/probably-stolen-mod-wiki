---
title: '特殊 NPC 剧情(导师与乔·王尔德)'
mod: lewd_meme_SpecialNPC
---
*适用版本: 淫色深空:特殊NPC故事拓展(lewd_meme_SpecialNPC) v0.1.1*

这个拓展不新增物品, 而是把主 mod 的 [[maiden_lower]] 在运行时改写成两位固定角色: 导师与乔·王尔德. 两人各有资格条件, 合格后排进顾客队列, 到店时在柜台上留下一位改写过的少女, 之后的晨报、处女事件与排卵诱发剂文本都换成专属剧情.

## 触发条件

- 前置: 安装并启用 `lewd_meme`(据 manifest 的 Prerequisites 段); 本拓展自己不新增物品, 受孕与苗床规则都走主 mod.
- 导师的资格: 现金不少于 7500, 且触手巢穴(LewdMemeBrood)有过出售精液或对顾客使用精液的记录; 记录读到一次就写成持久标记, 之后只再核对现金(据 MentorEligibility.cs:97-106、MentorEligibility.cs:122-137).
- 导师的即时触发: 订阅 LewdMemeBrood 的 `ItemSold` 与 `SemenUsedOnClient` 事件, 事件发生 0.1 秒后排一次; 另有一个每秒轮询的现金守望, 现金够了且还没出现就排(据 MentorEligibility.cs:86-95、MentorFundsWatcher.cs:25-51).
- 乔·王尔德的资格: 先在网络升级里买下「乔·王尔德的特殊服务」, 价格 10000, 分类 Service; 购买事件触发后立刻排到顾客队尾(据 JoeService.cs:7、JoeService.cs:36-38、Visitors.cs:83-89).
- 每日例行: 生成顾客的末尾钩子每天最多排一位, 按「导师→乔」的顺序取第一位尚未出现且合格的角色; 队列里或正在接待的客人里已有特殊访客时, 当天跳过(据 Visitors.cs:40-64、Visitors.cs:235-250).
- 读档补排: 读档 0.5 秒后把已合格但还没出现的角色补排一次(据 Visitors.cs:91-107).
- 概率与判定: 这条线没有随机数, 出不出场、谁先出场完全由上面的条件决定(据 Visitors.cs:51-60).

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 判定资格 | 导师看现金与巢穴精液记录, 乔看网络升级是否已买 | 两者互不阻塞 |
| 2. 生成顾客 | 建一个 `lewd_meme_SpecialNPC.<key>` 的顾客蓝图: 黑市阵营, 固定立绘, 不可开枪, 不可逮捕, 带三段开场对白 | 立绘走本拓展的图集(据 Visitors.cs:161-203、MentorMaidenPortraitPatch.cs:9-17) |
| 3. 到店上货 | 生成 1 件 `maiden_lower`, 按角色改写名称、描述、风味、阵营、体型、职业、三属性、身价与立绘 | 全部用标签写回物品(据 Visitors.cs:312-357、MaidenProfiles.cs:49-115) |
| 4. 打标记 | 写入 `LEWD_MEME_SPECIALNPC_MENTOR` 或 `_JOE`; 去掉原版五项偏好标签, 补上阴道/肛门敏感与「偏好已生成」 | 读档与悬停提示时都会重刷(据 SpecialMaidenTraits.cs:7-15、SpecialMaidenTraits.cs:34-75) |
| 5. 摆上柜台 | 优先前台, 其次后台; 两处都放不下就把物品销毁 | 失败也照样写「已出现」(据 Visitors.cs:343-381) |
| 6. 记已出现 | `seen_mentor_v1` 与 `seen_joe_v1` 置真, 导师还兼容旧的 `seen_iris_v3` | 之后例行生成不再考虑这一位(据 Visitors.cs:394-418) |
| 7. 晨报 | 醒来后排两个窗口: 乔的窗口延时 0.8 秒, 导师的合并窗口延时 0.6 秒; 首夜、处女、肛门处女与日常剧情拼在同一页 | 导师 640×460, 乔 640×460 偏左上(据 NightReport.cs:88-143、JoeNightReport.cs:44-46) |
| 8. 处女事件 | 触手 API 报告破处时在物品上挂待报标记; 导师另有标签变化兜底 | 报告显示后清待报、置已报(据 NightReport.cs:66-86、NightReport.cs:175-236) |
| 9. 道具文本 | 排卵诱发剂弹窗的标题与正文换成 `ovulation_<key>_*`; 调教值达到 60 用 trained, 否则 untrained | 标题留空时沿用原文, 正文里的 `{name}` 替换成苗床名(据 OvulationText.cs:128-157) |
| 10. 训练描述 | 苗床描述按调教值分三档: 0 用初始, 1-59 用中段, 60 及以上用训练完成 | 每次描述被写入都会重算(据 MentorMaidenTrainingDescriptionPatch.cs:25-26) |

规则要点:

- 两位共用同一件 `maiden_lower`: 物品 id 不变, 身份靠 `LEWD_MEME_SPECIALNPC_MENTOR` 与 `_JOE` 标签区分, 同一局里可以同时拥有两位(据 SpecialMaidenTraits.cs:17-32).
- 顾客蓝图只负责把角色送到店里, 不是可售商品; 真正能收进柜台的是到店后生成的那件少女(据 Visitors.cs:161-203、Visitors.cs:322-348).
- 每位角色的出场机会只有一次: 一旦走到上货这一步, 即使柜台放不下、物品被销毁, 已出现标记也会写入, 不会再排(据 Visitors.cs:319-321、Visitors.cs:377-380).
- 导师是软依赖: 它靠反射找 `LewdMemeBrood` 程序集读精液记录, 没装或没启用巢穴时读不到, 还没拿到合格标记的存档里导师就一直不合格(据 MentorEligibility.cs:26-51、MentorEligibility.cs:97-159).
- 乔的服务只触发一次排队: 购买事件过后, 他还能不能出现取决于例行生成里他是否尚未出现(据 Visitors.cs:130-133、JoeService.cs:11-21).
- 两条入口互不冲突: 例行生成每天最多一位, 事件触发可以在同一天再插一位, 只是不会重复排同一位(据 Visitors.cs:47、Visitors.cs:130-149).
- 改写后的少女仍按主 mod 的苗床规则参与受孕、产出与调教; 本拓展只加标签、文本与立绘(据 MaidenProfiles.cs:81-115).
- 关掉模组时会撤掉 Harmony 补丁并关掉两个晨报窗口, 之后不再刷新物品上的标签(据 ModEntry.cs:54-78).

## 数值一览

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 导师解锁现金 | 7,500 | 否 | 据 MentorEligibility.cs:8、MentorEligibility.cs:99 |
| 导师精液记录门槛 | 出售或使用记录大于 0 | 否 | 据 MentorEligibility.cs:129-134 |
| 现金轮询间隔 | 1 秒 | 否 | 据 MentorFundsWatcher.cs:27 |
| 乔·王尔德服务价格 | 10,000 | 否, 网络升级注册时固定 | 据 JoeService.cs:36 |
| 例行生成上限 | 每天 1 位 | 否 | 据 Visitors.cs:47、Visitors.cs:70 |
| 导师三属性 | 力 100 / 智 100 / 魅 100 | 否 | 据 MaidenProfiles.cs:106-108 |
| 乔·王尔德三属性 | 力 80 / 智 110 / 魅 110 | 否 | 据 MaidenProfiles.cs:70-72 |
| 改写少女身价 | 5,000 | 否 | 据 MaidenProfiles.cs:73-74、MaidenProfiles.cs:109-110 |
| 训练文本分档 | 调教值 0 / 1-59 / 60 及以上 | 否 | 据 MentorMaidenTrainingDescriptionPatch.cs:25-26 |
| 排卵弹窗分档 | 调教值 60 及以上用 trained | 否 | 据 OvulationText.cs:146 |
| 晨报窗口尺寸 | 640×460 | 否 | 据 NightReport.cs:267、JoeNightReport.cs:81 |
| 晨报延时 | 导师 0.6 秒 / 乔 0.8 秒 | 否 | 据 NightReport.cs:141、JoeNightReport.cs:46 |
| 导师日常剧情随机池 | 5 段 | 否 | 据 NightReport.cs:58、NightReport.cs:280 |
| 乔·王尔德日常剧情随机池 | 5 段 | 否 | 据 JoeNightReport.cs:97-99 |

## 相关物品

- [[maiden_lower]] —— 主 mod 的少女; 两位特殊 NPC 都是它在运行时的改写版, 物品 id 不变.

## 相关页面

- [淫色深空:特殊 NPC 故事拓展](../mods/lewd_meme_SpecialNPC.html) —— 本拓展的导航页.
- [苗床与少女养成](maiden-husbandry.html) —— 苗床的属性、调教值与夜间规则.
- [触手侵蚀](tentacle-corruption.html) —— 苗床箱与捕获设备的来源.
- [淫色深空系列](../sections/lewd-meme-series.html) —— 本 mod 所在的分区.
