---
item_id: 'xiaowo_auction_master_key'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '只卖给夜拍黑市掮客:另外三位采购员只按医疗、奢侈、工程各自的标签收货,违禁类只有黑市掮客收,他给自己开了收违禁品的口子,65000 是违禁类最高的货值'
    source: '据 AuctionMerchants.cs:104-118,127-138,196-205'
  - type: 'trade'
    text: '当赠礼送出时按 65000 计入违禁累计额,从零一步跨到 25000 的核心伙伴档(+10% 收购,下次到访预算 200000);违禁类关系只能靠违禁类货物堆,没有别的品类能顶'
    source: '据 AuctionMerchantRelations.cs:155-170,197-270;AuctionMerchantRules.cs:7-51'
  - type: 'limit'
    text: '名字叫母钥,源码却没有开锁或伪造凭证的回调:能开原版钥匙卡锁箱的是伪造通行芯片(满 10 次、用尽销毁),母钥只是普通违禁藏品;它在创建时被按 tier 3 打上 CONTRABAND 与 CONTRABAND_LEVEL_HIGH,拍卖场抽检标签会显示「高级违禁品」'
    source: '据 AuctionExclusiveCatalog.cs:208;AuctionExclusiveFactory.cs:19-30,170-196;AuctionController.cs:1586-1600'
  - type: 'story'
    text: '持有即记入藏品收集册的违禁栏;该栏 17 件,集齐领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-36,83-117'
sources:
  - source: '夜拍集装箱'
    detail: '违禁品箱的候选货物(tier 3),只有高级场的箱子能出;65000 超过高级场 40000 的最高阈值,抽货权重掉到最低的 1 档,是违禁类里最难抽到的货(据 AuctionCatalog.cs:240-280,300-311;AuctionLootRules.cs:13-26,37-137)'
related:
  - 'xiaowo_auction_root_access_lattice'
  - 'xiaowo_auction_biometric_spoofer'
  - 'xiaowo_auction_forged_pass'
  - 'xiaowo_auction_ghost_identity'
  - 'xiaowo_auction_container'
notes: '价格 65000,占 2×2 格;类型字段为空:违禁类的 NativeTypes 只在标签里带 ACCESS_CARD、WEAPON 或 MODULE 时才补类型,本件三个都没带(据 AuctionExclusiveCatalog.cs:263-274,214);tier 3,原生模板 junk,不可堆叠、单位数量为 1(据 AuctionExclusiveSpec.cs:21-27;AuctionExclusiveFactory.cs:147-148);全 mod 只有无主权黑钻(68000)比它贵。'
---
