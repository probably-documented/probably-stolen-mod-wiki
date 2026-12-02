---
item_id: 'xiaowo_auction_coilgun'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '卖给夜拍黑市掮客:30000 是全套专属货物里最贵的几件之一,商人按 WEAPON 类型和违禁品标签收购,收购价随赠礼累计额上浮 0/3/6/10%'
    source: '据 AuctionMerchants.cs:185-205;AuctionMerchantRules.cs:7-40;AuctionMerchantRelations.cs:109-138'
  - type: 'trade'
    text: '当赠礼交给黑市掮客按现值 30000 计入,一件就越过 25000 的核心伙伴线(+10%),是全套里最快的赠礼捷径;赠出后本件销毁'
    source: '据 AuctionMerchantRelations.cs:155-180,197-268;AuctionMerchantRules.cs:7-40,53-69'
  - type: 'limit'
    text: '类型写着 WEAPON、标签带 FIREARM,但原生模板是 junk,没有武器回调、没有开火效果;它顶不了武器位,只能当违禁货物与藏品'
    source: '据 AuctionExclusiveCatalog.cs:213;AuctionExclusiveSpec.cs:27;AuctionExclusiveFactory.cs:108-123;AuctionItemLinkRules.cs:22-45'
  - type: 'story'
    text: '持有即记入藏品收集册的违禁品栏;该栏共 17 件,集齐领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-36,93-117;AuctionExclusiveCatalog.cs:243-246'
sources:
  - source: '夜拍集装箱'
    detail: '违禁品箱的 tier 2 候选货物,新手场的 tier 上限是 1,抽不到它;在中级场按 30000 落到最稀档(权重 1),高级场才是第 4 档(5)。货物按箱子目标价值与主类别比例抽选,不是固定掉落(据 AuctionCatalog.cs:240-280;AuctionLootRules.cs:13-26,37-115,150-154)'
related:
  - 'xiaowo_auction_silent_bolt'
  - 'xiaowo_auction_outlaw_suppressor'
  - 'xiaowo_auction_sealed_illegal_ammo'
  - 'xiaowo_auction_root_access_lattice'
  - 'xiaowo_auction_container'
notes: '价格 30000,占 2×2 格;itemTypes 只有 WEAPON,FIREARM 只是标签;tier 2 因此带 CONTRABAND_LEVEL_HIGH(据 AuctionExclusiveCatalog.cs:213,248-289;AuctionExclusiveFactory.cs:19-30);原生模板 junk,不可堆叠、单位 1(据 AuctionExclusiveFactory.cs:147-148)。'
---
