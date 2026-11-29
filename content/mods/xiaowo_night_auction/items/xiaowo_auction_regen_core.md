---
item_id: 'xiaowo_auction_regen_core'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '卖给夜拍医疗采购员:医疗商人按 MEDICAL 收下本件;28000 的货值在未建立合作时的 10 万预算里占近三成,单件就能清掉一轮库存'
    source: '据 AuctionMerchants.cs:112-118,127-138,196-205;AuctionMerchantRules.cs:42-51'
  - type: 'trade'
    text: '当赠礼交给医疗采购员时按 28000 计入累计额,一件直接到核心伙伴(+10% 收购,到访预算升到 200000);到顶之后该商人不收赠礼,别再拿它填累计额'
    source: '据 AuctionMerchantRelations.cs:155-175,197-236;AuctionMerchantRules.cs:7-51'
  - type: 'limit'
    text: '类型是 MEDICAL,原生模板却是 junk:双击没有检查、治疗或解毒逻辑,和能止伤的军规止血泡沫、战地止血敷料不是一类,在医疗箱里它是纯转售货'
    source: '据 AuctionExclusiveCatalog.cs:199;AuctionExclusiveSpec.cs:27;AuctionExclusiveFactory.cs:108-123'
  - type: 'story'
    text: '持有即记入藏品收集册的医疗栏;医疗栏共 17 件,集齐领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-36,83-117;AuctionExclusiveCatalog.cs:243-246'
sources:
  - source: '夜拍集装箱'
    detail: '医疗箱的 tier 2 货物,新手场货池只到 tier 1;28000 越过中级场的 20000 分档线,在中级场是权重 1 的最稀档,到高级场才是权重 5 的档,属于医疗箱里最难开出的一类(据 AuctionLootRules.cs:13-26,44-47;AuctionCatalog.cs:240-280)'
related:
  - 'xiaowo_auction_organ_matrix'
  - 'xiaowo_auction_nano_suture'
  - 'xiaowo_auction_plasma_cooler'
  - 'xiaowo_auction_organ_case'
  - 'xiaowo_auction_container'
notes: '价格 28000,占 2×2 格;类型 MEDICAL,tier 2;规格沿用目录默认的 2×2(据 AuctionExclusiveSpec.cs:21-23;AuctionExclusiveCatalog.cs:199);原生模板 junk、无使用回调;不可堆叠、单位数量 1(据 AuctionExclusiveFactory.cs:147-148)。'
---
