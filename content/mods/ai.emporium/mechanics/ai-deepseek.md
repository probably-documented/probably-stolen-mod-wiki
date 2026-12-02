---
title: 'DeepSeek 剧情（留着灯的房间、六幕与四种结局）'
mod: ai.emporium
---
*适用版本: AI 商栈：可能是熟客(ai.emporium) v1.3.81*

DeepSeek 的第一章「留着灯的房间」是一条独立剧情: 她从匿名礼物开始接近你, 收下钥匙后可以回家, 在家中翻出账本与收纳盒, 最后在四个选项里定下关系; 结局之后还能继续升级住处、买下隔壁产业房。

## 触发条件

- 触发时机: 剧情开关默认开着; 关闭后夜间外出按原路返回, 住宅与家务暂停, 进度、资金和设施保留 (据 DeepSeekChapter.cs:287、DeepSeekChapter.cs:419-439、zh.csv:1969)。
- 第一幕: 按普通访客规则首次到店即开场。她的档位是 1 (基础 25%), 首日 3, 冷却 3 天 (据 AiRegistry.cs:30-49、AiScheduler.cs:172)。
- 匿名礼物: 见过她之后, 每次开店时若距上次礼物满 3 天就送一份; 选「顺着她留下」后缩到 2 天 (据 DeepSeekChapter.cs:1750-1766)。
- 钥匙: 第一幕里累计收过 2 份礼物, 下一次到店时她在收尾对话里留下钥匙与便条 (据 DeepSeekChapter.cs:648-669、DeepSeekChapter.cs:1672-1696)。
- 回家: 剧情进度到第二幕且钥匙已交付才解锁住宅; 到访满 2 个不同日子, 离开或留宿时听完邀请就解锁「顺路回家」 (据 DeepSeekHome.cs:252-262、DeepSeekChapter.cs:1339-1345)。
- 店铺回访: 第一次到过家之后, 从第二天起她会在营业时来店推进三四幕; 需要撬棍事件的夜晚过去后才继续 (据 DeepSeekChapter.cs:172-202、DeepSeekChapter.cs:585-606)。
- 结局四之后: 她离开 7 天, 期间不来店、电话无人接, 家里是关灯的空屋 (据 DeepSeekChapter.cs:106-116、DeepSeekChapter.cs:1185-1188、AiCards.cs:231-234)。
- 可选捷径: 齿轮里可开「保证来访并赠送住宅钥匙」(首次到店直接给钥匙), 或「跳过第一章」(直接推到雇佣结局并开放产业房) (据 DeepSeekChapter.cs:289-290、DeepSeekChapter.cs:93-104、DeepSeekChapter.cs:441-500)。

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 第一幕 初见 | 她第一次来店, 说原来你真的住在柜台后面; 当天照常交易 | 开场即把进度推到第一幕 (据 DeepSeekChapter.cs:543-560) |
| 2. 第二幕 收下钥匙 | 收满两份匿名礼物后的下一次到店, 她在收尾对话里交出钥匙和手写便条 | 钥匙进背包后住宅地点才可用 (据 DeepSeekChapter.cs:648-669、DeepSeekHome.cs:252-262) |
| 3. 第三幕 家里 | 第一次回家播六段开场; 之后可查看 8 个热点, 看满 3 处触发留宿邀请 | 住过 2 个不同日子后解锁返程选项 (据 DeepSeekChapter.cs:815-823、DeepSeekChapter.cs:1002-1013、DeepSeekChapter.cs:1339-1345) |
| 4. 第四幕 账本 | 店铺回访提到门口有人想撬门; 回家读那本厚账本, 后半本每天一页写的是你 | 读完账本进入等待段 (据 DeepSeekChapter.cs:585-606、DeepSeekChapter.cs:1034-1041) |
| 5. 第五幕 收纳盒 | 两天后回家, 高柜里的收纳盒没有盖严; 依次读草稿、收据、契约三张纸, 她回来把话说完 | 三张纸齐了才进入结尾段 (据 DeepSeekChapter.cs:831-851、DeepSeekChapter.cs:1060-1134) |
| 6. 第六幕 回应 | 四个选项对应雇佣同住、顺着她留下、边界室友、送她离开; 结局写进账本 | 结局后可回看、重选或重走第一章 (据 DeepSeekChapter.cs:1137-1155、DeepSeekChapter.cs:2376-2433) |
| 7. 结局之后 | 升级床铺、熨衣板与厨房, 买下隔壁产业房; 按路线继续收礼物、拿工钱或换货 | 产业房要求已有任一结局 (据 DeepSeekChapter.cs:1455-1483、DeepSeekConstruction.cs:3973-3983) |

规则要点:

- 匿名礼物按需求挑: 伤口深给软膏, 伤口浅给绷带, 犯烟瘾/酒瘾/药瘾各给对应的缓解物, 没电池给 100 能量币, 没吃的给营养果, 都不缺就随机挑果类; 食物和绷带一次给 2 件, 其余 1 件, 每份都附手写便条 (据 DeepSeekChapter.cs:1767-1801、DeepSeekChapter.cs:1895-1930、DeepSeekChapter.cs:1940-1953)。
- 结局是「雇佣同住」或「边界室友」、「送她离开」之后礼物停发; 只有「顺着她留下」继续每 2 天送 (据 DeepSeekChapter.cs:1750-1766)。
- 带「秘密爱慕者」特质时, 礼物改走原版匿名礼物钩子, 间隔也由原版决定; 收到后同样计入礼物数, 也照常判断食物或伤口 (据 DeepSeekChapter.cs:1698-1737)。
- 家的 8 个热点是门口拖鞋、晚饭、锅、钢盆、床、地铺、作息表、柜格; 前 3 处看完就触发第一次留宿邀请 (据 DeepSeekChapter.cs:59、DeepSeekChapter.cs:1002-1013)。
- 读过一次的热点会换成短句; 已经买下店铺时, 作息表换成「不用再标交租」的版本 (据 DeepSeekChapter.cs:1004、DeepSeekChapter.cs:1014-1017)。
- 睡在家里固定把伤口往下压 2 点并标记伤口稳定; 家 Lv2 起让次日第一位普通交易客人多吃 15% 好感, Lv3 起受益的是前两位 (据 DeepSeekChapter.cs:1831-1858、zh.csv:1971-1973)。
- 每天离家或在家过夜会拿到一份便当, 家 Lv3 后升级成家常菜; 家常菜吃下能把烟、酒、药三类成瘾各压 1 点 (据 DeepSeekChapter.cs:1816-1829、DeepSeekMeals.cs:141-196、DeepSeekItems.cs:59-61)。
- 雇佣同住结局每周按房租的 10% 发工钱, 在交租日或按揭扣款日结算, 买断店铺后每 7 天按原租金基准结算; 现金不够就记欠薪, 不会扣成负数, 付出去的工钱转进家用备用金 (据 DeepSeekChapter.cs:2090-2144)。
- 送她离开结局会把她移出队伍并清掉排队中的预约; 7 天之后契约热点重新出现, 可以在那里请求她回来 (据 DeepSeekChapter.cs:1185-1188、DeepSeekChapter.cs:917-928、DeepSeekChapter.cs:990-1000、DeepSeekChapter.cs:1217-1229)。
- 产业房要已有结局才开放, 买下后电话里多出「货物配送 · 店铺 ↔ 产业房」; 同住线来店是送补给, 边界室友线是拿水或日用品换货 (据 DeepSeekConstruction.cs:3973-3983、AiPhones.cs:394-411、DeepSeekAnnexVisitor.cs:49-80、zh.csv:1913、zh.csv:2428-2429)。
- 结局后在书桌打开剧情账本, 能回看当前结局、读其他路线摘要、重走第一章; 重走保留住宅、钥匙、设备、物品和资金 (据 DeepSeekChapter.cs:2376-2510)。
- 重走期间产业仍按记录里的旧结局运作, 新结局确定前不会提前换线 (据 DeepSeekConstruction.cs:4504-4512、zh.csv:2499)。

## 数值一览

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 剧情模式 | 开 | 是 | 据 DeepSeekChapter.cs:287 |
| 返程时询问是否回家 | 开 | 是 | 据 DeepSeekChapter.cs:288 |
| 保证来访并赠送住宅钥匙 | 关 | 是 | 据 DeepSeekChapter.cs:289 |
| 跳过第一章 | 关 | 是 | 据 DeepSeekChapter.cs:290 |
| 匿名礼物间隔 | 3 天; 「顺着她留下」为 2 天 | 否 | 据 DeepSeekChapter.cs:1758-1766 |
| 拿钥匙所需礼物 | 2 份 | 否 | 据 DeepSeekChapter.cs:648 |
| 解锁顺路回家所需到访 | 2 个不同日子 | 否 | 据 DeepSeekChapter.cs:1339-1345 |
| 留宿邀请所需探索 | 3 处热点 | 否 | 据 DeepSeekChapter.cs:1008-1011 |
| 收纳盒纸张数 | 3 张 | 否 | 据 DeepSeekChapter.cs:61、DeepSeekChapter.cs:1104-1114 |
| 收纳盒出现等待 | 2 天 | 否 | 据 DeepSeekChapter.cs:831-836 |
| 家 Lv2 费用 | 250 | 是, 0 到 5000 | 据 DeepSeekChapter.cs:293、DeepSeekChapter.cs:1460-1477 |
| 家 Lv3 费用 | 500 | 是, 0 到 10000 | 据 DeepSeekChapter.cs:294、DeepSeekChapter.cs:1460-1477 |
| 每晚安睡的伤口恢复 | 2 | 是, 0 到 5 | 据 DeepSeekChapter.cs:292、DeepSeekChapter.cs:1841 |
| 次日好感客人数 | Lv2 1 位, Lv3 2 位 | 否 | 据 DeepSeekChapter.cs:1843-1847 |
| 雇佣结局周薪 | 房租的 10% | 是, 0% 到 50% | 据 DeepSeekChapter.cs:291、DeepSeekChapter.cs:2099 |
| 送走后的离开天数 | 7 天 | 否 | 据 DeepSeekChapter.cs:1187 |
| 大单台词门槛 | 500 | 是, 100 到 10000 | 据 DeepSeekChapter.cs:295、DeepSeekChapter.cs:535-541 |
| 产业房费用 | 3000 | 是, 0 到 50000 | 据 DeepSeekConstruction.cs:4001、DeepSeekConstruction.cs:4651 |
| 产业房储物格 | 400 / 格, 最多 12 格 | 是 | 据 DeepSeekConstruction.cs:3967、DeepSeekConstruction.cs:4652 |
| 墙纸 / 护墙板 | 180 / 320 | 是, 0 到 5000 | 据 DeepSeekConstruction.cs:4653-4654、DeepSeekConstruction.cs:4583-4588 |
| 便当 / 家常菜 | 营养 4 / 8, 价值 12 / 25 | 否 | 据 DeepSeekItems.cs:59-61 |
| 家常菜缓解成瘾 | 烟、酒、药各 1 点 | 否 | 据 DeepSeekMeals.cs:182-196 |

## 相关物品

- [[ai_deepseek_home_key]] —— 挂着蓝色鲸尾的黄铜钥匙, 交付后住宅与「顺路回家」才成立。
- [[ai_deepseek_bento]] —— 她每天给你留的一份便当。
- [[ai_deepseek_home_meal]] —— 家 Lv3 后替换便当的家常菜, 吃下能压成瘾。
- [[ai_ds_industry_1]] —— 产业房里的可扩建储物容器, 每加一格 400。

## 相关页面

- [访客与名片](ai-visitors.html) —— 她平时按普通访客规则来店, 也是拿名片和拨号的入口。
- [AI 商栈：可能是熟客](../mods/ai.emporium.html) —— mod 导航页, 物品与其余说明从这里进。
- [玩法扩展](../sections/gameplay-extensions.html) —— 本 mod 所在的分区。
