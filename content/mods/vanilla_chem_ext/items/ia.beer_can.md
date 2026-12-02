---
item_id: 'ia.beer_can'
mod: 'vanilla_chem_ext'
usage:
  - type: 'use'
    text: '开罐即饮:做成酒精饮料(InitAlcohol 强度 1),同时带物质、酒精、饮料、水四种类型。'
    source: '据 Beer.cs:132-153,178-184'
  - type: 'sell'
    text: '基础价 25;品质分三档,普通原价、上等 +40%(35)、完全不能喝 -100%(0);六种常见买水顾客只在品质为普通及以上时才收。'
    source: '据 BeerQuality.cs:14-16;BeerWaterBuyers.cs:7-14'
sources:
  - source: '桶装啤酒倒出'
    detail: '桶温不在 2-8°C(或剩余不足 500 毫升)时双击桶装啤酒,倒出的就是这一罐,每份约 333 毫升;一桶 2 升最多 6 罐,桶里剩不到 333 毫升时倒最后一份并销毁空桶(据 Beer.cs:346-379,12-16,50-52)'
related:
  - 'ia.beer_keg'
  - 'ia.draft_beer'
  - 'ia.beer_notes'
  - 'ia.beer_quality_notes'
notes: '价格 25,占 1×2 格;品质从桶复制,价格再按品质修正。说明写「放进通电冰箱可以冰镇」「可以使用冰箱冰镇以加价」(zh.csv:129,151),但代码里温度标签 CONTAINER_TEMP_TAG 只加在桶上,罐装本身没有温度字段或冰镇逻辑(据 Beer.cs:30,132-153,267-284)。'
---
