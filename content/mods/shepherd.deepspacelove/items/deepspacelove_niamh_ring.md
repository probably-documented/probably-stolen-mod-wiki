---
item_id: 'deepspacelove_niamh_ring'
mod: 'shepherd.deepspacelove'
usage:
  - type: 'use'
    text: '双击物品格里的戒指或对它执行「激活」，弹出妮芙·麦克娜玛拉的全身立绘；窗口可拖动、Esc 关闭，开启时按存档里记着的皮肤载图。'
    source: '据 Niamh/RingSystem.cs:62-65、Niamh/RingPortraitUi.cs:203-310'
  - type: 'mod'
    text: '右键或「切换」操作把立绘换到下一套皮肤，顺序为睡衣、休闲装、正面礼装、侧面礼装、婚纱共 5 套；轮换即写档，窗口开着时立刻换成新立绘。'
    source: '据 Niamh/RingSystem.cs:66-69、Niamh/Progression.cs:123-130、content.niamh.json 的 fullBodySkins'
  - type: 'use'
    text: '在立绘窗口里 0.36 秒内连点两下开始闲聊，随机取 33 条戒指闲聊中的一条；只有双击立绘能触发，和房间里的对话不是同一批，也不掉好感。'
    source: '据 Niamh/RingPortraitUi.cs:322-358、content.niamh.json 的 ringChats'
  - type: 'story'
    text: '阶段 4 剧情带求婚标记，弹窗里选「同意」才进待发放；「不同意」结束这条线，「我再想想」会在之后一次日常到访收尾时重问。'
    source: '据 Niamh/DialogueFlow.cs:338、Niamh/Progression.cs:101-121、content.niamh.json 的 stages'
  - type: 'limit'
    text: '妮芙这枚被单独屏蔽了 INSPECTABLE_TAG，不能像普通物品那样用放大镜检视；每位角色同样只发一枚，重复领取会被已领取状态挡下。'
    source: '据 RingInspectableTagHook.cs:14-19、Niamh/RingSystem.cs:76-78'
sources:
  - source: '求婚剧情发放'
    detail: '阶段 4 剧情带 marriageRequest，选「同意」后进入待发放；之后读档末期或开店时尝试放进后仓背包、背包、展示柜，放不下就保留待领取，下次读档或开店再试（据 Niamh/DialogueFlow.cs:338、Niamh/MarriageUi.cs:23、90-93、Niamh/Plugin.cs:242、299、Niamh/RingSystem.cs:74-108）。'
    probability: '每位角色一枚'
related:
  - 'deepspacelove_meijie_ring'
notes: '占地 1×1、价值 0；文本来自 content.niamh.json 的内嵌内容表，立绘含婚纱一套。持有戒指（背包或房间柜子里都算）才能入住夜间房间并解锁换装与夫妻同心；由于屏蔽了检视标签，放大镜对它无效，本 mod 只有两枚戒指，related 只能互相引用（据 Niamh/RingSystem.cs:45-61、RoomModule.cs:860-871、RingInspectableTagHook.cs:14-19）。'
---
