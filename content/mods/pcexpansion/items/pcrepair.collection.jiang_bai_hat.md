---
item_id: 'pcrepair.collection.jiang_bai_hat'
mod: 'pcexpansion'
title: ''
usage:
  - type: 'showcase'
    text: '放进收藏柜展示后：本次赃物/违禁品交易的最终正犯罪增量减半并向上取整；原生修正后的当日累计调查增量最多到 10，其他来源的增量不变。'
    source: '据 CollectionBenefits.cs:100-122、CollectionCrimeEffects.cs:162、Localization/zh.csv:55'
  - type: 'story'
    text: '帽子是江白线的信物：答应他借住并走完告别剧情，他会把旧帽子交给玩家；拒绝借住也没关系，只要还没拿到，阿夜带货时会补卖一顶。'
    source: '据 JiangbaiStoryRuntime.cs:686-700、JiangbaiStoryRuntime.cs:897-933、CollectionBusinessRuntime.cs:2836-2842、Localization/zh.csv:91'
  - type: 'use'
    text: '取出不收费，帽子从展位回到工作间储物箱，犯罪增量减免也随之失效；不摆出来时它只是件旧物，剧情和补购都已经结束，不会再有第二顶。'
    source: '据 CollectionRoomAdapter.cs:87、CollectionRoom.cs:30-40、Localization/zh.csv:132-136'
sources:
  - source: '江白告别剧情'
    detail: '答应江白借住、推进到 farewell 对话时他把旧帽子送给玩家，礼物会随其它报酬一起放上柜台。（据 JiangbaiStoryRuntime.cs:686-700、JiangbaiStoryRuntime.cs:897-933、Localization/zh.csv:91）'
    probability: '剧情来源，拒绝借住则错过'
  - source: '阿夜带货补购'
    detail: '拒绝借住且尚未取得帽子时，阿夜的带货来访会摆出一顶，基准价 30,000 C，成交价按议价结果；阿夜从首访起每 7 天带货一次，帽子只在没拿到时补一次。（据 CollectionShopRules.cs:20、CollectionShopRules.cs:27-39、CollectionBusinessRuntime.cs:2836-2842、Localization/zh.csv:53）'
    probability: '仅补一次'
related:
  - 'pcrepair.collection.golden_xiya'
  - 'pcrepair.collection.fish_ornament'
  - 'pcrepair.collection.limited_coin'
notes: '价格固定为 0，是收藏品而不是可卖商品；占收藏柜 2×2 格。补购那一顶要按 30,000 C 的基准议价，实际付出以成交价为准。效果只在陈列且完好时生效。（据 CollectionItemDefinitions.cs:204、CollectionCatalog.cs:42、CollectionBenefits.cs:245-249）'
---
