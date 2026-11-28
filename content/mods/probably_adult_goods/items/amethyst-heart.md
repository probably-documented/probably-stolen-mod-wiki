---
item_id: 'amethyst-heart'
mod: probably_adult_goods
title: ''
usage:
  - type: 'use'
    text: '装进 [[electric_dildo]] 的电池槽当电源:槽里有电时电动假阳具会切换成通电外观,断电则换回普通外观'
    source: '据 ElectricDildoFactory.cs:39、107-115;电池槽由 PowerHelper.CanDrawPowerSource 判定'
  - type: 'process'
    text: '当作可回充电池:容量 1000 kJ,每个周期结束时自动回充 1000 kJ,回满为止'
    source: '据 AmethystHeartFactory.cs:9-11、27-30、35-58'
  - type: 'sell'
    text: '奇珍出售:卖给按预算购物的买家时无视预算上限,成交价按买家剩余预算结算,结算前会把物品价值临时改成预算对应的数额'
    source: '据 ItemSheet.cs:79-95、Patch_UnlimitedSaleBudgetCheck.cs:8-13、Patch_UnlimitedSalePayout.cs:27-34'
  - type: 'drag-target'
    text: '放进 [[dragon_collection_case]] 收纳:收藏柜只接收带 ADULT_PRODUCT 类型的物品,它同时带肛塞标签'
    source: '据 ContainerFactory.cs:60;ADULT_PRODUCT 类型据 物品标签价格.csv 第 29 行'
sources:
  - source: '垃圾场普通分组(奇珍)'
    detail: '先在模组设置里打开「拾取奇珍」,奇珍拾取表才会注册;打开后垃圾场普通分组按奇珍池抽,抽到后按池内权重选具体型号'
    probability: '分组权重 4,随「拾取概率倍率」缩放(据 LootHooks.cs:45-49)'
  - source: '垃圾场新鲜分组(奇珍)'
    detail: '同一张奇珍拾取表也挂在新鲜垃圾分组上,开关关闭时两处都不会出现'
    probability: '分组权重 4,随「拾取概率倍率」缩放(据 LootHooks.cs:47-49)'
related:
  - "Maid'sTail"
  - "Abyss'sFlower"
  - 'anal_plug_fake_jewelry'
  - 'electric_dildo'
notes: '占地 1×2,基础价 90,电量 1000 kJ(据数据与 AmethystHeartFactory.cs:9-11)。商人进货池会显式排除奇珍,所以它只从奇珍拾荒来;品质固定为全新而非随机(据 ItemCatalog.cs:207、AmethystHeartFactory.cs:23)。'
---
