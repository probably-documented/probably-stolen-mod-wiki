---
item_id: 'agri_harvest_shears'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'harvest'
    text: '把剪子拖到穗羽鸟或卷绒兽身上取毛:只对已经攒够 3 个饱食夜晚、有现成份数的牲畜生效,取下的穗羽或卷绒落进牲畜所在的物品栏;剪子本身不消耗,短角豚不能剪'
    source: '据 AgriLivestockInteraction.cs:7-30;AgriLivestockRuntime.cs:185-209'
  - type: 'use'
    text: '可以放进原版工具箱的槽位,装备后用槽位快捷键直接点牲畜;2.0.12 起旧存档里的采集剪也适用'
    source: '据 AgriLivestockInteraction.cs:16-22;UpdateNotes-2.0.12.txt:7'
  - type: 'sell'
    text: '开通小兽牧养时赠一把,之后可向退役牧场主补购,基础价 60'
    source: '据 AgriLivestockAccess.cs:61-78,107;AgriLivestockItems.cs:307-318'
sources:
  - source: '获取途径'
    detail: '解锁网络升级 agri_expansion.LIVESTOCK 时连同两只穗羽鸟一起发放;与退役牧场主对话结束后其货架也会上架一把（据 AgriLivestockAccess.cs:61-78,90-108;AgriLivestockTraderPatch.cs:3-20）'
  - source: '目标判定'
    detail: '只在目标标识是穗羽鸟或卷绒兽、双方都属于玩家、且目标身上有可收份数时可用;产物放进目标所在的物品栏,原版工具不因使用而损耗（据 AgriLivestockInteraction.cs:7-30）'
  - source: '数据登记'
    detail: '作为 TOOL 类物品登记,尺寸 1×2、价值 60,带 TOOLBOX_ITEM_TAG（据 AgriLivestockItems.cs:307-318）'
related:
  - 'agri_grainbird'
  - 'agri_fleecebeast'
  - 'agri_grainbird_feather'
  - 'agri_fleece'
  - 'agri_livestock_milker'
notes: '不堆叠;不能剪短角豚,豚的产物只有奶与屠宰后的皮、肉（据 AgriLivestockInteraction.cs:9;AgriLivestockRules.cs:96-108）。'
---
