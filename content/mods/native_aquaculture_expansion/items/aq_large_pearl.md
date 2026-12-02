---
item_id: 'aq_large_pearl'
mod: 'native_aquaculture_expansion'
usage:
  - type: 'sell'
    text: '基础价 600，是普通珍珠的 7.5 倍，归类 LUXURY_ITEM，按奢侈品出售'
    source: '据 ExtensionItemDirectory.cs:70-76'
  - type: 'limit'
    text: '和普通珍珠共用同一次掷点，只有命中大珍珠档才出；除出售没有别的用途，占 2×2 格，比普通珍珠更占货架，开壳前也要先腾出这么大的位置'
    source: '据 ShellOpening.cs:44-136;PearlLottery.cs:17-31;ItemFootprints.cs:51-54'
sources:
  - source: '海贝开壳'
    detail: '用带 BLADE_ITEM_TAG 的刀具处理属于自己的完整海贝，掷点在 9500 以上（满 10000）才出大珍珠，也就是 5%；旧存档里没重掷过的海贝按旧阈值 9900 算，只剩 1%；据 ShellOpening.cs:19-26,63-67,90-95;PearlLottery.cs:7-31'
    probability: '5%'
related:
  - 'aq_pearl'
  - 'aq_sea_clam'
  - 'aq_empty_shell'
notes: '价格 600，占 2×2 格，走的是没有专属尺寸时的默认方形；注册时先清空继承类型再加 LUXURY_ITEM，除出售外没有配方用途（据 ExtensionItemDirectory.cs:70-76;ItemFootprints.cs:51-54）。'
---
