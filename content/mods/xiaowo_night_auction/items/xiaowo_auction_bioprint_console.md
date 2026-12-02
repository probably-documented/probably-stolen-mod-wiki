---
item_id: 'xiaowo_auction_bioprint_console'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '卖给夜拍医疗采购员:医疗商人把本件列进收购 id 清单,成交价按赠礼累计额上浮 0/3/6/10%;52000 的货值也是它能带动的收购预算的主要去处'
    source: '据 AuctionMerchants.cs:132-138,196-205;AuctionMerchantRules.cs:7-51;AuctionMerchantRelations.cs:109-138'
  - type: 'trade'
    text: '当赠礼送掉:一件 52000 就超过 25000 的最高档,医疗采购员立刻变成核心伙伴,此后收购加成 10%、每次到访预算 200000,但本件会被销毁'
    source: '据 AuctionMerchantRelations.cs:155-170,220-236;AuctionMerchantRules.cs:7-51'
  - type: 'limit'
    text: '没有任何打印或治疗交互,双击不会产出器官或药品;它只是原生 junk 模板加专属外观,价值全在转售与收藏'
    source: '据 AuctionExclusiveSpec.cs:27;AuctionNewItems.cs:18,51-73;AuctionExclusiveFactory.cs:108-123'
  - type: 'story'
    text: '持有即记录到藏品收集册的医疗栏,集齐医疗分类领 2000¢,全册领 5000¢;记录只看是否曾经持有'
    source: '据 AuctionCollection.cs:26-36,93-117'
sources:
  - source: '夜拍集装箱'
    detail: '医疗箱的候选货物(tier 3),只有高级场的箱子能开出来;高级场入场费 1500¢,箱内货物按目标价值抽选,本件的 52000 货值通常只在高质量箱子里出现(据 AuctionCatalog.cs:240-280;AuctionLootRules.cs:13-26,37-137;AuctionRules.cs:45-53)'
related:
  - 'xiaowo_auction_organ_matrix'
  - 'xiaowo_auction_regen_core'
  - 'xiaowo_auction_surgical_arm'
  - 'xiaowo_auction_container'
notes: '价格 52000,占 3×2 格;类型 MEDICAL,tier 3;单位数量固定为 1 且不可堆叠(据 AuctionExclusiveFactory.cs:147-148);全 mod 里货值最高的医疗货物之一,仅次于未登记器官打印矩阵的 62000。'
---
