---
item_id: 'xiaowo_auction_rescue_salts'
mod: 'xiaowo_night_auction'
usage:
  - type: 'use'
    text: '双击使用,按原版嗅盐的条件恢复意识,使用后消耗一件;生成时直接取原版 smelling_salt 作模板,能不能用、在什么场合用都照原版判定'
    source: '据 AuctionNewItems.cs:12;AuctionItemLinks.cs:66-76,79-123'
  - type: 'sell'
    text: '卖给夜拍医疗采购员:医疗商人按 MEDICAL 收购;750 是全套医疗货里最低的一档,适合把医疗箱开出来的零碎一次出清'
    source: '据 AuctionMerchants.cs:112-118,127-138,196-205;AuctionMerchantRules.cs:42-51'
  - type: 'trade'
    text: '当赠礼交给医疗采购员时按 750 计入累计额:四件越过 3000 的熟客线(+3%),十四件到 10000 的合作档(+6%),三十四件才到核心伙伴;赠出后不可再自用'
    source: '据 AuctionMerchantRelations.cs:155-175,197-236;AuctionMerchantRules.cs:7-40,62-69'
  - type: 'story'
    text: '持有即记入藏品收集册的医疗栏,集齐医疗分类领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-36,83-117'
sources:
  - source: '夜拍集装箱'
    detail: '医疗箱的 tier 1 候选,三档会场都能出;750 在三个会场都落在中段:新手场是权重 20 的第二档,中级场与高级场是权重 60 的常见档,所以它比同栏的再生核心容易见到得多(据 AuctionLootRules.cs:11-26,44-47;AuctionCatalog.cs:240-280)'
related:
  - 'xiaowo_auction_field_dressing'
  - 'xiaowo_auction_sterile_gauze'
  - 'xiaowo_auction_hemostatic_foam'
  - 'xiaowo_auction_burn_gel'
  - 'xiaowo_auction_container'
notes: '价格 750,占 1×1 格;类型 MEDICAL,tier 1;原生模板为原版嗅盐(据 AuctionNewItems.cs:12);不可堆叠、单位数量 1(据 AuctionExclusiveFactory.cs:147-148)。'
---
