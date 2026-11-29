---
item_id: 'pcrepair.collection.luoxi_toolbox'
mod: 'pcexpansion'
title: ''
usage:
  - type: 'showcase'
    text: '放进收藏柜展示后：开放 T4、T5 空机箱本体的材料维修，范围只到机箱本体，内部配件不在内。'
    source: '据 CollectionBenefits.cs:98、MachineRepairAdapter.cs:164、PartProcessingAdapter.cs:291、Localization/zh.csv:70'
  - type: 'order'
    text: '洛夕的维修委托是三连单：每次她递来一只破损 T3 空机箱，修好放上柜台交回；第 3 次交回后结算报酬，工具包随报酬一起给。中途放弃只把借件还回去，不计数。'
    source: '据 CollectionQuestRules.cs:27-28、CollectionQuestRules.cs:58-65、CollectionBusinessAdapter.cs:313-337、Localization/zh.csv:68、Localization/zh.csv:98-99'
  - type: 'use'
    text: '取出不收费，工具包回到工作间储物箱，T4/T5 空机箱本体维修同时关闭；已经修好的机器不受影响。'
    source: '据 CollectionRoomAdapter.cs:87、CollectionRoom.cs:30-40、CollectionBenefits.cs:245-249'
sources:
  - source: '洛夕的维修委托'
    detail: '第 15 天起、并且修过一次 T3 空机箱后出现；要连续完成 3 次指定 T3 空机箱维修归还，三次办完才发工具包。（据 CollectionQuestRules.cs:31-40、CollectionQuestRules.cs:22-29、Localization/zh.csv:68）'
    probability: '唯一来源'
related:
  - 'pcrepair.computer_case_t4'
  - 'pcrepair.computer_case_t5'
  - 'pcrepair.collection.miku_plush'
notes: '价格固定为 0，是收藏品而不是可卖商品；占收藏柜 3×2 格。委托借给你的机箱自带破损标签，修好后交回即可，不用自己备料。（据 CollectionItemDefinitions.cs:204、CollectionCatalog.cs:41、CollectionBusinessAdapter.cs:313-337）'
---
