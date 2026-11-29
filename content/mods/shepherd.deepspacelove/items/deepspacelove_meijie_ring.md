---
item_id: 'deepspacelove_meijie_ring'
mod: 'shepherd.deepspacelove'
usage:
  - type: 'use'
    text: '在物品格里双击或走「激活」操作，打开莓婕·梅杰的全身立绘窗口；窗口可拖动、Esc 关闭，反复打开不消耗任何东西。'
    source: '据 Meijie/RingSystem.cs:62-65、Meijie/RingPortraitUi.cs:203-310'
  - type: 'mod'
    text: '立绘窗口开着时用右键或「切换」操作轮换皮肤，顺序为常服、西装、礼服、战斗服共 4 套；当前选择写进存档，窗口会当场重画。'
    source: '据 Meijie/RingSystem.cs:66-69、Meijie/Progression.cs:168-175、content.meijie.json 的 fullBodySkins'
  - type: 'use'
    text: '在立绘上 0.36 秒内连点两下开始闲聊，从 33 条戒指闲聊里随机抽一条逐句播放；这批闲聊只在立绘窗口里触发，不消耗天数或好感。'
    source: '据 Meijie/RingPortraitUi.cs:322-358、content.meijie.json 的 ringChats'
  - type: 'story'
    text: '阶段 4 的剧情场景带求婚标记时弹出「同意 / 不同意 / 我再想想」三选一，只有选「同意」才把戒指置为待发放；选「不同意」拿不到，选「我再想想」会在之后某次日常到访结束时再问一次。'
    source: '据 Meijie/DialogueFlow.cs:339-340、Meijie/Progression.cs:146-166、content.meijie.json 的 stages'
  - type: 'limit'
    text: '每位角色只发一枚，领过之后不再走待发放流程；同一 ID 若已被别的 mod 注册，本 mod 不覆盖对方，只把奖励留成待领取。'
    source: '据 Meijie/Progression.cs:152-155、Meijie/RingSystem.cs:21-38'
sources:
  - source: '求婚剧情发放'
    detail: '阶段 4 剧情带 marriageRequest，选「同意」后置为待发放；读档末期或开店时依次找后仓背包、背包、展示柜的空位，三处都放不下就保留待领取状态，下次读档或开店再试（据 Meijie/DialogueFlow.cs:339-340、Meijie/MarriageUi.cs:24、94-97、Meijie/Plugin.cs:234、291、Meijie/RingSystem.cs:74-108）。'
    probability: '每位角色一枚'
related:
  - 'deepspacelove_niamh_ring'
notes: '占地 1×1、价值 0；名字、说明与风味取自 content.meijie.json 的内嵌内容表。持有它（含放在房间柜子里）才会解锁夜间房间的入住、换装与夫妻同心，这枚仍保留原版放大镜检视；本 mod 只有两枚戒指，related 只能互相引用（据 Meijie/RingSystem.cs:45-61、RoomModule.cs:860-871、RingInspectableTagHook.cs:14-19）。'
---
