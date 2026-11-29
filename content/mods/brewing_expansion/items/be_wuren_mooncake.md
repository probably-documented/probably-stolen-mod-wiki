---
item_id: 'be_wuren_mooncake'
mod: 'brewing_expansion'
usage:
  - type: 'sell'
    text: '基础价 815, 与中秋限定的玉兔衔桂酒同价; 描述写明可售卖或收藏, 但数据里没给它挂顾客收购特性, 也没有卡路里'
    source: '据 RemainingItems.cs:97,152-153,272-273;BarrelWine.cs:72'
  - type: 'limit'
    text: '只能从月团礼盒里开出来: 中秋盲盒(925)七件奖品里礼盒占 30%, 礼盒里固定只有这一枚, 没有第二种来源'
    source: '据 RemainingConsumables.cs:176-177;RemainingItems.cs:94'
  - type: 'process'
    text: '既不能压原浆也不能下酒瓶: 它只有 FOOD 品类与 815 的标价, 没有酿酒原料标签, 也不在可浓缩果实表里'
    source: '据 BrewingFruits.cs:39-59,72-83;BrewingBarrel.cs:310-314'
sources:
  - source: '月团礼盒'
    detail: '礼盒本身 0 价、占 2×2, 双击开盒固定得到一枚五仁月饼, 盒里没有随机; 礼盒只从中秋盲盒的七件奖品里抽, 权重 30（据 RemainingConsumables.cs:176-177;RemainingItems.cs:94,97）'
    probability: '30%'
related:
  - 'be_midautumn_mooncake_box'
  - 'be_midautumn_blindbox'
  - 'be_midautumn_moon_osmanthus'
  - 'be_midautumn_osmanthus_wine'
notes: '价格 815, 占 3×3 格; 中秋限定里标价最高的一件(月华桂与四件装饰都是 0), 与玉兔衔桂酒同为 815。(据 RemainingItems.cs:69-72,97;BarrelWine.cs:72)'
---
