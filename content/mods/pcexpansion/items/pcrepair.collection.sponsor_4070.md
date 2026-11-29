---
item_id: 'pcrepair.collection.sponsor_4070'
mod: 'pcexpansion'
title: ''
usage:
  - type: 'showcase'
    text: '放进收藏柜展示后：所有矿机算力 +3%；按描述里的实现口径，任意池都按同算法/模式 5090 基准的 4 倍算，32GB 显存、标准 190W。'
    source: '据 CollectionBenefits.cs:50-60、CollectionHardwareProfiles.cs:17、Localization/zh.csv:125'
  - type: 'limit'
    text: '只有成功卖出 5 台不同的完整 T4/T5 电脑才触发，卖零件不计数；包裹由上层买家在对话里交给你，只会给一次。'
    source: '据 CollectionQuestRules.cs:73、CollectionBusinessRuntime.cs:1460-1494、CollectionBusinessRuntime.cs:2140-2143、Localization/zh.csv:123'
  - type: 'use'
    text: '取出不收费，纪念卡回到工作间储物箱，3% 算力加成随即消失；它是盒装收藏品，带显卡标签也装不进机器。'
    source: '据 CollectionRoomAdapter.cs:87、CollectionRoom.cs:30-40、NativeItemCodec.cs:627-631'
sources:
  - source: '上层买家转交'
    detail: '第 45 天起，累计向顾客成功卖出 5 台不同的完整 T4/T5 电脑后，上层买家会把纪念包裹与纪念信交给玩家；计数只认成功卖出的整机。（据 CollectionQuestRules.cs:73、CollectionBusinessRuntime.cs:1460-1494、CollectionBusinessRuntime.cs:2140-2143、Localization/zh.csv:123）'
    probability: '唯一来源'
related:
  - 'pcrepair.collection.rtx6000_ada'
  - 'pcrepair.collection.ryzen_9800x3d'
  - 'pcrepair.collection.seven_dreams'
notes: '价格固定为 0，是收藏品而不是可卖商品；占收藏柜 2×4 格。数据里带 PCREPAIR_COMPUTER_SUPPLIES 品类和 T5 显卡标签，但藏品不能当配件装进机器。（据 CollectionItemDefinitions.cs:204、CollectionCatalog.cs:38、CollectionItemDefinitions.cs:258-275、NativeItemCodec.cs:627-631）'
---
