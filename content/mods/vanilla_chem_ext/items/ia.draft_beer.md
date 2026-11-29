---
item_id: 'ia.draft_beer'
mod: 'vanilla_chem_ext'
usage:
  - type: 'use'
    text: '从冷藏桶里倒出的 500 毫升一杯,做成酒精饮料(InitAlcohol 强度 1);只有桶温在 2-8°C 且剩余至少 500 毫升时,双击桶装啤酒才倒得出它。'
    source: '据 Beer.cs:346-379,155-176'
  - type: 'limit'
    text: '当天有效:过夜后自动变成「跑了气的扎啤」,名字、描述、贴图都换掉,价格从 50 降到 25,只能按罐装啤酒的价钱卖。'
    source: '据 Beer.cs:397-428;zh.csv:133-134'
  - type: 'sell'
    text: '基础价 50,品质三档 -100%/0/+40%;六种常见买水顾客只在品质普通及以上时才收。'
    source: '据 Beer.cs:22,165;BeerQuality.cs:14-16;BeerWaterBuyers.cs:7-14'
sources:
  - source: '冷藏桶装啤酒倒出'
    detail: '把桶温降到 2-8°C 后双击桶倒出,每桶 2 升最多 4 杯;桶里剩不到 333 毫升时倒最后一份并销毁空桶(据 Beer.cs:346-379,32-34,12-16)'
related:
  - 'ia.beer_keg'
  - 'ia.beer_can'
  - 'ia.beer_quality_notes'
notes: '价格 50,占 2×2 格;品质从桶复制,过夜统一结算跑气后价格降到 25、贴图换成跑气版本。(据 Beer.cs:165-169,346-379,397-428)'
---
