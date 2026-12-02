---
title: '结婚戒指(获取、立绘闲聊与皮肤切换)'
mod: shepherd.deepspacelove
---
*适用版本: 深空之恋：可能是真爱(shepherd.deepspacelove) v2.0.10*

两枚戒指是这个 mod 仅有的物品, 一人一枚. 只有在对应角色求婚时选「同意」才会发放; 拿到之后双击打开全身立绘, 立绘窗口里连点两下开始闲聊, 右键切换立绘皮肤. 戒指同时是夜间房间的钥匙.

## 触发条件

- 获取: 阶段 4 的剧情场景带求婚标记, 弹出三选一; 选「同意」后把戒指标记为待发放(据 DialogueFlow.cs:336-338、Progression.cs:101-112).
- 发放: 读档末期或开店时反复尝试, 依次找后仓背包、背包、展示柜的空位; 三处都放不下就保留待领取, 下次读档或开店再试(据 RingSystem.cs:74-108、Plugin.cs:299).
- 打开立绘: 在物品栏双击或走「激活」操作(据 RingSystem.cs:62-65).
- 闲聊: 立绘窗口里 0.36 秒内连点两下(据 RingPortraitUi.cs:322-331).
- 换皮肤: 右键 / 切换操作直接轮换到下一套(据 RingSystem.cs:66-69、Progression.cs:123-130).
- 每位角色只发一枚: 已经领过就不再重复发放(据 RingSystem.cs:76-78).

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 求婚 | 阶段 4 的剧情走完, 对方提出结婚 | 场景带 `marriageRequest` |
| 2. 选择 | 同意 / 不同意 / 再想想 | 「再想想」会在之后某次日常到访结束时再问一次(据 Progression.cs:114-121) |
| 3. 待发放 | 只有选「同意」才置为待发放状态 | 不同意不会拿到戒指 |
| 4. 落到手里 | 读档或开店时放进后仓背包 / 背包 / 展示柜 | 空间不足会一直保留待领取 |
| 5. 打开 | 双击弹出全身立绘窗口 | 按当前皮肤载入图片 |
| 6. 闲聊 | 连点立绘, 从 33 条里随机抽一条 | 逐句播放, 可跳过打字机 |
| 7. 换装 | 右键轮换皮肤, 立即刷新窗口 | 选择存进存档 |
| 8. 开门 | 持有戒指解锁夜间房间与对应 buff | 见[夜间房间](dsl-room.html) |

规则要点:

- 两枚戒指都是 1×1 的物品, 价值 0, 名字、说明与风味文本来自 mod 内嵌的内容表(据 RingSystem.cs:45-61、RingLocalizedText.cs:125-157).
- 妮芙 5 套立绘(睡衣、休闲装、正面礼装、侧面礼装、婚纱), 莓婕 4 套(常服、西装、礼服、战斗服); 轮换顺序就是这份列表的顺序(据 content.niamh.json、content.meijie.json、Progression.cs:123-130).
- 闲聊与房间里的对话不是同一批: 戒指闲聊各 33 条, 只靠双击触发, 不消耗任何天数或好感(据 RingPortraitUi.cs:333-358).
- 戒指对房间的意义: 入住、换装、两项夫妻同心都要先持有对应戒指, 柜子里的戒指也算持有(据 RoomModule.cs:860-871).
- 婚后对方不再日常到访, 戒指是之后唯一的互动入口(据 Rules.cs:117-120).
- 妮芙那枚额外关掉了原版的放大镜检视标签, 所以不能像普通物品那样放大查看; 莓婕那枚保持原样(据 RingInspectableTagHook.cs:14-19、RingMagnifier.cs:26-65).
- 立绘窗口可拖动、Esc 关闭; 换肤时窗口若开着会当场重画(据 RingPortraitUi.cs:240-310).
- 戒指注册失败或被别的 mod 占用同 ID 时不覆盖对方, 只把奖励留成待领取(据 RingSystem.cs:21-38).

## 数值一览

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 戒指数量 | 2 枚 | 否 | 据 data/mods/shepherd.deepspacelove.json |
| 占地与价值 | 1×1, 价值 0 | 否 | 据 RingSystem.cs:53、RingSystem.cs:61 |
| 妮芙立绘套数 | 5 套 | 否 | 据 content.niamh.json 的 fullBodySkins |
| 莓婕立绘套数 | 4 套 | 否 | 据 content.meijie.json 的 fullBodySkins |
| 戒指闲聊条目 | 各 33 条 | 否 | 据 content.niamh.json、content.meijie.json 的 ringChats |
| 双击判定窗口 | 0.36 秒 | 否 | 据 RingPortraitUi.cs:325 |
| 发放重试时机 | 每次读档 / 开店 | 否 | 据 RingSystem.cs:74-108、Plugin.cs:299 |
| 放大镜检视 | 妮芙戒指屏蔽, 莓婕戒指可用 | 否 | 据 RingInspectableTagHook.cs:14-19 |

## 相关物品

- [[deepspacelove_niamh_ring]] —— 妮芙·麦克娜玛拉的结婚戒指, 金戒镶钻石与祖母绿.
- [[deepspacelove_meijie_ring]] —— 莓婕·梅杰的结婚戒指, 铂金镶蓝宝石与粉蓝宝石.

## 相关页面

- [角色剧情与好感](dsl-story.html) —— 求婚发生在阶段 4 的剧情里, 好感与交易规则都在这里.
- [夜间房间](dsl-room.html) —— 戒指解锁的房间, 以及入住与夫妻同心 buff.
- [深空之恋：可能是真爱](../mods/shepherd.deepspacelove.html) —— mod 导航页, 其余内容从这里进入.
