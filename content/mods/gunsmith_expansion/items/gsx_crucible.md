---
item_id: 'gsx_crucible'
mod: 'gunsmith_expansion'
usage:
  - type: 'use'
    text: '能量剑，同时带 WEAPON 与 MELEE_WEAPON 类型；按刀械登记（HusbandryHelper.InitBladeItem），可以当近战武器用，也能卖给收刀械的顾客。'
    source: '据 GunsmithExpansion/Crucible.cs:25-32'
  - type: 'sell'
    text: '价值 1100、违禁 3 级，是全 mod 最贵的近战货；枪械拆解表里没有它（它也不是 ADV_GUN），拆不成零件，只能整件出手。'
    source: '据 GunsmithExpansion/Crucible.cs:25-28、GunsmithExpansion/Workshop.cs:10-102'
  - type: 'limit'
    text: '没有任何打印芯片，3D 打印机做不出来；唯一稳定来源是收藏家箱子里那 5% 的独占分支，而且要先没抽中 Malorian。'
    source: '据 GunsmithExpansion/Crates.cs:420-439'
sources:
  - source: '收藏家箱子'
    detail: '先判 Malorian（基础 5%，每空一次 +1%），没中再掷 5% 直接给 Crucible；否则走极光 15% 或收藏家枪池，并附 2 件稀有配件（据 Crates.cs:105-115、Crates.cs:420-439）。'
    probability: '5% × (1 − Malorian 概率)，Malorian 起始 5%'
related:
  - 'gsx_crate_collector'
  - 'gsx_malorian'
  - 'gsx_gilded_pistol'
  - 'gsx_bayonet'
notes: '价值 1100、占 14×4；WEAPON / MELEE_WEAPON，违禁 3 级；选取音用自带的 crucible_select，缺资源时退回 knife_select（据 Crucible.cs:14-32）。'
---
