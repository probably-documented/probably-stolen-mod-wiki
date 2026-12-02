---
item_id: 'be_advanced_yeast_reactor'
mod: 'brewing_expansion'
usage:
  - type: 'craft'
    text: '放进空酒瓶或酿造桶的酵母位替代普通酵母; 酵母无限循环, 一整瓶发酵完也不会消失, 酿造桶还会把它放回酵母位'
    source: '据 RemainingItems.cs:63,219-227;BrewingBarrel.cs:487-495'
  - type: 'process'
    text: '酵母强度 5; 用它发酵的酒会被打上「顶级违禁品」标记(违禁等级 4), 按物品描述发酵时间压到一天'
    source: '据 RemainingItems.cs:226-231;FormalRecipeFermentation.cs:33,41-44;Localization/zh.csv:307'
sources:
  - source: '四十七的酿酒商店'
    detail: '夜晚去酿酒商店, 货架上就有一件(坐标 8,7), 基础价 20000; 每次进店补一次货, 买走后要等下一趟（据 FormalShopLayout.cs:48;FormalShop.cs:283-320）'
related:
  - 'be_golden_yeast_reactor'
  - 'be_forbidden_yeast_reactor'
  - 'be_large_brewing_barrel'
  - 'be_brewing_manual'
  - 'be_banzhan_suanku_wine'
notes: '价格 20000, 占 2×2 格; 酵母强度 5, 成品酒带 4 级违禁标记。(据 RemainingItems.cs:63,226-231)'
---
