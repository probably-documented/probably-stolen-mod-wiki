---
title: '剧情与结局（序章到第五章、七个结局）'
mod: disaster_day
---
*适用版本：災變日 Disaster Day（disaster_day）v2.0.3*

买下店铺后接进来的一条完整剧情线：埃莉诺带着「怪病」的警告回来，空间站的隔离一级级收紧，姜智安、灯塔、革命军与上层军队几方在第五章收束，最后由三个抉择把剧情打到七个结局里的一个。

## 触发条件

- 硬前置：基础线里埃莉诺必须已经加入革命军（`eleanorDriveChoice == 2`），不满足时整条剧情不会启动（据 DisasterDayEvents.cs:3817-3820；据 zh.csv `setup_eleanor`）。
- 起算点：买下店铺后的第 7 天起；当天第一位顾客固定是来警告的埃莉诺（据 DisasterDayEvents.cs:3859-3860；据 DisasterDayEvents.cs:3934-3937）。
- 剧情设定纸：买店后第一次开店时弹一次，可选节奏，也能勾选补齐缺的条件；确认或关掉之后同一存档不再出现（据 DisasterDaySetup.cs:44；据 DisasterDaySetup.cs:212-220；据 zh.csv `setup_warning`）。
- 可强制的三项：埃莉诺成为革命军、曾经借钱给乔治奥、塞尔皮科以治安官身份活下来。只有当前存档缺的项才会列出来，勾了就改写存档且无法复原（据 DisasterDaySetup.cs:72-104；据 zh.csv `setup_intro`）。
- 必要的只有第一项；乔治奥与塞尔皮科只影响各自的段落和结局后的送别，不勾也能按正常流程在剧情里达成（据 zh.csv `setup_eleanor`；据 DisasterDaySetup.cs:106-116）。
- 概率与判定：章节本身没有随机成败，随机只出现在相对天数（4 到 7 天这类区间）和夜间值班的人数上（据 DisasterDayEvents.cs:3770-3773；据 DisasterDayStation.cs:208-211）。

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 设定纸 | 选原版速度或加速，并决定是否改写存档补齐条件 | 每个存档一次，之后不能改（据 DisasterDaySetup.cs:193-220） |
| 2. 序章 | 埃莉诺的警告 → 武器需求新闻（4-7 天后）→ 爆发 → 隔离 → 军人来买军火（卖则随后药品短缺，不卖则埃莉诺道谢、军人放话）→ 研究员与白色医疗箱 → 第二次隔离 → 暴躁症封锁、军队发辨别指南 | 新闻时长 3 天，封锁按需求加成影响成交（据 DisasterDayEvents.cs:3823-3841；据 DisasterDayEvents.cs:4867-4884；据 DisasterDayEvents.cs:4482-4494） |
| 3. 第一章 | 埃莉诺被带走，选告诉、给解药还是装不知道 → 第 2 天军人来访与封锁一，第 5 天防化兵，第 9 天军火买卖 | 埃莉诺的去向从这里开始分岔（据 DisasterDayEvents.cs:5577-5623；据 DisasterDayEvents.cs:5692-5695） |
| 4. 第二章 | 军火那笔之后，封锁二、塞尔皮科、埃莉诺的藏身处依次到来 → 埃莉诺的结果 → 受伤的军人 → 姜智安登场 | 姜登场即第三章开场（据 DisasterDayEvents.cs:4267-4282） |
| 5. 第三章 | 乔治奥的谢礼 → 姜的店 → 奥罗拉 → 姜的过去 → 狂躁症 → 姜的请求（解锁夜间空间站）→ 三次封锁、两次夜间值班，中间夹着线人 Kyle | 每步间隔 1 到 4 天；第三章末转到第四章（据 DisasterDayEvents.cs:1130-1190） |
| 6. 第四章 | 新闻 → 埃莉诺 → 队长 → 姜 → 乔治奥 → 奥罗拉 → 姜 → 埃莉诺 → 姜 → 店内出现狂暴者、沈的夜 → 塞尔皮科 → 队长 → Kyle → 埃莉诺收尾 | 红键（狂暴）在这一章才解禁（据 DisasterDayEvents.cs:1920-1967） |
| 7. 第五章 | 封区从 D+1 开始，三次关键抉择，最后一个夜晚，D+23 出结局新闻 | 日程按章节起点排（据 DisasterDayEvents.cs:804-866） |
| 8. 结局之后 | 结局新闻之后是讣告新闻与一串送别访客，最后一位给出结局标题 | 送别名单随结局变化（据 DisasterDayEvents.cs:2762-2807；据 DisasterDayEvents.cs:3323-3364） |

规则要点：

- 第五章只有三个抉择真正决定结局：告不告诉埃莉诺换班的空档、告不告诉队长革命军要冲隔离区、交不交出完成版阿斯莫夫与尤大的纸条（据 DisasterDayEvents.cs:2815-2840）。
- 沈被说服的条件是交得出那两件证据，而且背包里还要有奥罗拉的看诊笔记；少了笔记，药和字条只能换来「改变不了什么」（据 DisasterDayEvents.cs:3214-3266）。
- 埃莉诺信任小于 0 时，第五章根本没有「告诉她」这个选项，等同自动拒绝（据 DisasterDayEvents.cs:3125-3133）。
- 队长生死看受伤军人的结果：`injured_soldier_result == 3` 视为已经死了，会直接改掉结局（据 DisasterDayEvents.cs:1832-1836；据 DisasterDayEvents.cs:2825-2827）。
- 错过任何一步都不会卡死：每个章节都有兜底，漏掉的抉择按默认值补上（据 DisasterDayEvents.cs:4898；据 DisasterDayEvents.cs:2878-2908）。
- 结局不是单独的画面，而是新闻事件加送别对话，标题由最后一位访客说出（据 DisasterDayEvents.cs:3417-3428）。

### 结局判定

| 编号 | 结局 | 条件 |
| --- | --- | --- |
| 1 | 尽力 | 沈被说服 + 没告诉队长 + 没告诉埃莉诺 + 队长还活着 |
| 2 | 尽力（差一点） | 沈被说服 + 没告诉队长 + （告诉了埃莉诺 或 队长已死） |
| 3 | 尽力（被捕） | 沈被说服 + 告诉队长 + 没告诉埃莉诺 |
| 4 | 尽力（两面） | 沈被说服 + 告诉队长 + 告诉了埃莉诺 |
| 5 | 灯塔 | 沈没被说服 + 告诉队长 |
| 6 | 革命军 | 沈没被说服 + 没告诉队长 + 告诉了埃莉诺 |
| 7 | 两败俱伤 | 沈没被说服 + 没告诉队长 + 没告诉埃莉诺 |

（据 DisasterDayEvents.cs:2815-2840；标题据 zh.csv:1263-1313）

### 夜间空间站与灯塔

- 第三章姜的请求之后解锁夜间空间站；四个键是黄（暴怒）、橙（狂躁）、红（狂暴）、铃（放行），橙色在第三章、红色在第四章才解禁（据 DisasterDayEvents.cs:1622；据 StationDirector.cs:633-651）。
- 判错只算一个 `wrong`，但被放过去的病人会记成「漏放」，第二天按 50% 概率变成店里的顾客；整晚不去也算一次漏放（据 StationDirector.cs:664-720；据 DisasterDayRageClients.cs:120-147）。
- 完美的一晚（全部判对）加一点姜的好感，灯塔另有奖励（据 DisasterDayEvents.cs:1036-1044；据 DisasterDayLighthouse.cs:370-379）。
- 灯塔防疫专线是 11902，通报正确 +10 声望并发通知单与血液样本，通报错误 -15；声望低于 -20 时通知单变成冷的、不再给样本（据 DisasterDayLighthouse.cs:24-30；据 DisasterDayLighthouse.cs:380-406）。

## 数值一览

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 剧情启动条件 | 埃莉诺已成为革命军 | 否 | 据 DisasterDayEvents.cs:3817-3820 |
| 剧情起始日 | 买店后第 7 天 | 否 | 据 DisasterDayEvents.cs:3859-3860 |
| 原版节奏时长 | 约 150 天 | 否 | 据 zh.csv `setup_pace_note` |
| 加速节奏时长 | 约 70 天，几乎每天推一件 | 剧情设定纸上选 | 据 zh.csv `setup_pace_note`；据 DisasterDayEvents.cs:3780-3783 |
| 新闻事件时长 | 3 天 | 否 | 据 DisasterDayEvents.cs:4487 |
| 新闻需求加成 | 普通 33，短缺与封区 50 | 否 | 据 DisasterDayEvents.cs:4467；据 DisasterDayEvents.cs:2869 |
| 暴躁症封锁冷却 | 10 天 | 否 | 据 DisasterDayEvents.cs:4528-4533 |
| 第五章日程（相对章节起点） | 封区 1、姜 3、乔治奥 5、队长 7、乔治奥 11、埃莉诺 13、封锁 15、塞尔皮科 15、夜间值班 16、姜的请求 16、姜 20、队长 20、沈 21、最后一夜 22、结局新闻 23 | 否，加速时整列压缩 | 据 DisasterDayEvents.cs:804-866 |
| 夜间值班人数 | 5 到 8 人 | 否 | 据 DisasterDayStation.cs:208 |
| 其中的暴怒病人 | 1 到 2 人 | 否 | 据 DisasterDayStation.cs:209 |
| 其中的相似症状 | 1 到 3 人 | 否 | 据 DisasterDayStation.cs:211 |
| 漏放的病人变成顾客 | 每晚每个 50% | 否 | 据 DisasterDayRageClients.cs:138-147 |
| 灯塔声望增减 | 通报对 +10，通报错 -15 | 否 | 据 DisasterDayLighthouse.cs:24-25 |
| 灯塔声望范围 | -200 到 200 | 否 | 据 DisasterDayLighthouse.cs:28-29 |
| 灯塔声望门槛 | 20 / 40 / 60 / 80 / 100，负面 -20 / -40 | 否 | 据 DisasterDayLighthouse.cs:31-38 |
| 埃莉诺信任 | 救过她 +1、军火选择 ±1、药品短缺选择 ±1、用过热线 -1、夜间值班结果 -1 到 +2 | 否 | 据 DisasterDayEvents.cs:5479-5497 |
| 结局数量 | 7 种 | 否 | 据 DisasterDayEvents.cs:2815-2840 |

## 相关物品

- [[disasterday_rage_guide]] —— 军队留下的暴躁症辨别指南，也是灯塔系统的开启条件。
- [[disasterday_mania_guide]] —— 第三章姜的请求时到手，橙色键从此可用。
- [[disasterday_berserk_guide]] —— 第四章店里出现狂暴者后拿到，红色键从此可用。
- [[disasterday_asimov_final]] —— 完成版阿斯莫夫，第五章交给沈的两件证据之一。
- [[disasterday_youda_note]] —— 尤大的纸条，另一件证据，缺一件就拿不出手。
- [[disasterday_aurora_notes]] —— 奥罗拉的看诊笔记，决定沈会不会被真正说服。
- [[disasterday_kyoho_wine]] —— 巨峰葡萄酒，只有结局 1、2 里埃莉诺会送。
- [[disasterday_jiang_gift]] —— 姜智安的谢礼，结局后固定送出一份，里面还有巧克力。
- [[disasterday_shen_letter]] —— 沈主任的信，和谢礼一起给。
- [[disasterday_blue_needle]] —— 蓝针，第三章线人 Kyle 的货，卖出去的次数会被记下。
- [[disasterday_lighthouse_slip_right]] —— 灯塔通知单，通报正确的凭证。
- [[disasterday_unknown_blood]] —— 不知名的血液，通报正确与完美值班的附带报酬。

## 相关页面

- [災變日 Disaster Day](../mods/disaster_day.html) —— mod 导航页。
- [玩法扩展](../sections/gameplay-extensions.html) —— 本 mod 所在的分区。
- [安装攻略](../site/install-guide.html) —— 把 mod 放进 `Mods` 目录并在模组菜单里启用。
