---
item_id: 'be_midautumn_moon_osmanthus'
mod: 'brewing_expansion'
usage:
  - type: 'eat'
    text: '可以直接吃, 一颗 20 卡路里; 但它真正的去处是酒瓶'
    source: '据 BrewingFruits.cs:104;BrewingHydroponics.cs:242-256'
  - type: 'craft'
    text: '酿酒: 两颗月华桂塞进空酒瓶, 加酵母与 750 毫升水发酵, 出来是玉兔衔桂(815); 这是它唯一的专属配方'
    source: '据 BarrelWine.cs:213,249-250;Localization/zh.csv:653'
  - type: 'process'
    text: '混酿会跑偏: 配上月华桂以外的果实只会走兜底档, 按对方果实的稀有度出杂酿(80)、异调(115)、错付(220)或余烬(460), 都不是玉兔衔桂'
    source: '据 BarrelWine.cs:394-401'
  - type: 'limit'
    text: '压不成原浆: 可浓缩标记是关的, 酿造桶的原料区进不去, 只有空瓶单酿这一条路'
    source: '据 BrewingFruits.cs:57;FruitPulp.cs:26-29;BrewingBarrel.cs:312-314'
sources:
  - source: '中秋盲盒「限定」'
    detail: '中秋盲盒七件里月华桂占 25%, 是继月团礼盒(30%)之后第二常见的奖品; 它没有种子也不在水培作物表里, 开盒是唯一来源（据 RemainingConsumables.cs:176;BrewingHydroponics.cs:46-63）'
    probability: '25%'
related:
  - 'be_midautumn_blindbox'
  - 'be_midautumn_osmanthus_wine'
  - 'be_midautumn_mooncake_box'
  - 'be_osmanthus_fruit'
notes: '价格 0, 占 2×2 格; 品质分固定 2, 进酒时按两颗合计 4 分算。(据 BrewingFruits.cs:57,92-94)'
---
