---
item_id: 'xiaowo_auction_nano_suture'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '卖给夜拍医疗采购员:本件带 MEDICAL,医疗商人的收购清单收这一类,8000 的货值配上 0/3/6/10% 的关系加成,单件就抵得上未建立合作时 10 万预算的 8%'
    source: '据 AuctionMerchants.cs:127-138,196-205;AuctionMerchantRules.cs:31-51'
  - type: 'limit'
    text: '名字像急救包,却没有使用回调:原生模板是 junk,本 mod 只给无菌纱布包、军规止血泡沫和战地止血敷料挂了原版绷带模板,本件双击不会处理伤势,也不会被消耗'
    source: '据 AuctionItemLinkRules.cs:22-45,109-116;AuctionExclusiveCatalog.cs:198'
  - type: 'order'
    text: '接医疗类采购委托时一件算 1 件进度;第 3、6、9…周出现的「指定 1 件一级物品」单会在医疗类 13 件一级货里随机点名,本件是候选之一,被点到时卖 1 件给医疗采购员即可(返点上限 2500)'
    source: '据 AuctionCommissions.cs:34-40;AuctionOrderRules.cs:34-40,52-60'
  - type: 'story'
    text: '持有即记入藏品收集册的医疗栏;该栏 17 件,集齐领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-36,83-117'
sources:
  - source: '夜拍集装箱'
    detail: '医疗箱的候选货物(tier 1),三档会场都进池;8000 在新手场(阈值 6000)越过最高线,抽货权重只剩 1,中级场是权重 5,高级场(阈值 3000/10000)则是权重 20,所以新手场几乎见不到,高级场反而常见(据 AuctionCatalog.cs:240-280,300-311;AuctionLootRules.cs:13-26,37-137)'
related:
  - 'xiaowo_auction_field_dressing'
  - 'xiaowo_auction_hemostatic_foam'
  - 'xiaowo_auction_sterile_instruments'
  - 'xiaowo_auction_neural_repair'
  - 'xiaowo_auction_container'
notes: '价格 8000,占 2×2 格;类型 MEDICAL,tier 1,原生模板 junk;不可堆叠、单位数量为 1(据 AuctionExclusiveCatalog.cs:198;AuctionExclusiveSpec.cs:21-27;AuctionExclusiveFactory.cs:147-148);当赠礼送出按 8000 计入医疗累计额,过熟客线(+3%),离 10000 的合作伙伴档还差 2000。'
---
