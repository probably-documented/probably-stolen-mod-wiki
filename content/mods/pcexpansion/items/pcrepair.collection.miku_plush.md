---
item_id: 'pcrepair.collection.miku_plush'
mod: 'pcexpansion'
title: ''
usage:
  - type: 'showcase'
    text: '放进收藏柜展示后回收比例 +25 个百分点：普通回收 75%，学过高效回收则 100%（封顶 100%）；回收预算按物品实际损坏价值计算并向上取整。'
    source: '据 CollectionBenefits.cs:74-84、BatchRecyclingAdapter.cs:150-157、Localization/zh.csv:74'
  - type: 'order'
    text: '下层装机佬的 T2 显卡维修委托：他借你一张破损 T2 显卡，修好后放柜台交回，玩偶随报酬一起给；只要一次。'
    source: '据 CollectionQuestRules.cs:15、CollectionQuestRules.cs:35、CollectionBusinessAdapter.cs:338、Localization/zh.csv:72、Localization/zh.csv:93-94'
  - type: 'use'
    text: '取出不收费，玩偶回到工作间储物箱，回收加成随即消失；想恢复就先存进工作间再放回展位，展柜只认完好的藏品。'
    source: '据 CollectionRoomAdapter.cs:87、CollectionRoom.cs:30-40、Localization/zh.csv:132-136'
sources:
  - source: '下层装机佬的维修委托'
    detail: '第 7 天起、且完成过一次材料维修后出现；接单时拿到一张破损 T2 显卡，修好交回柜台即可，只做一次。（据 CollectionQuestRules.cs:31-40、CollectionQuestRules.cs:22-29、Localization/zh.csv:72）'
    probability: '唯一来源'
related:
  - 'pcrepair.collection.luoxi_toolbox'
  - 'pcrepair.collection.golden_xiya'
  - 'pcrepair.component_gpu_t2'
notes: '价格固定为 0，是收藏品而不是可卖商品；占收藏柜 2×2 格。加成叠在初始回收率上而不是替换它：初始 50% 变 75%，高效回收的 75% 变 100%。（据 CollectionItemDefinitions.cs:204、CollectionCatalog.cs:37、BatchRecyclingAdapter.cs:150-157）'
---
