---
item_id: 'aq_pearl'
mod: 'native_aquaculture_expansion'
usage:
  - type: 'sell'
    text: '基础价 80，归类 LUXURY_ITEM，按奢侈品出售'
    source: '据 ExtensionItemDirectory.cs:70-76'
  - type: 'limit'
    text: '除出售外没有配方或投喂用途；它只从开壳里出，海贝养在缸里不会自动产珠，每次开壳只出一件产物（空壳、普通珍珠或大珍珠），开壳前要给产物留位置'
    source: '据 ShellOpening.cs:44-136;PearlLottery.cs:17-31'
sources:
  - source: '海贝开壳'
    detail: '用带 BLADE_ITEM_TAG 的刀具处理属于自己的完整海贝，海贝不能完全腐烂；每次消耗 1 只，掷点决定产物：空海贝壳 70%、普通珍珠 25%、大珍珠 5%，旧存档里没重掷过的海贝按 85/99 的旧阈值算，普通珍珠只剩 15%；据 ShellOpening.cs:19-26,63-67,90-95;PearlLottery.cs:7-31'
    probability: '25%'
related:
  - 'aq_sea_clam'
  - 'aq_large_pearl'
  - 'aq_empty_shell'
notes: '价格 80，占 1×1 格；注册时先按海捞物建好，再清空继承的物品类型改成 LUXURY_ITEM，所以它仍带 AQ_SEA_LOOT_TAG、能进活鱼箱，但没有 FOOD 标签（据 ExtensionItemDirectory.cs:44-57,70-76;ItemFootprints.cs:41-46）。'
---
