---
item_id: 'maid-s-tail'
mod: probably_adult_goods
title: ''
usage:
  - type: 'drag-target'
    text: '放进 [[dragon_collection_case]] 收纳:收藏柜只接收带 ADULT_PRODUCT 类型的物品,它同时带肛塞与奇珍标签'
    source: '据 ContainerFactory.cs:60;ADULT_PRODUCT 类型据 物品标签价格.csv 第 30 行'
  - type: 'showcase'
    text: '摆进店铺展示柜,计入成人用品总值,用来把进店买家抬到更高档:总值 ≥1 来下层买家、≥145 来中层、≥300 且第 14 天后来上层'
    source: '据 Patch_ShowcaseCustomer.cs:15-28、ShowcaseClients.cs:308-322'
  - type: 'sell'
    text: '奇珍出售:卖给按预算购物的买家时无视预算上限,成交价按买家剩余预算结算,结算前会把物品价值临时改成预算对应的数额'
    source: '据 ItemSheet.cs:79-95、Patch_UnlimitedSaleBudgetCheck.cs:8-13、Patch_UnlimitedSalePayout.cs:27-34'
sources:
  - source: '垃圾场普通分组(奇珍)'
    detail: '先在模组设置里打开「拾取奇珍」,奇珍拾取表才会注册;打开后垃圾场普通分组按奇珍池抽,抽到后按池内权重选具体型号'
    probability: '分组权重 4,随「拾取概率倍率」缩放(据 LootHooks.cs:45-49)'
  - source: '垃圾场新鲜分组(奇珍)'
    detail: '同一张奇珍拾取表也挂在新鲜垃圾分组上,开关关闭时两处都不会出现'
    probability: '分组权重 4,随「拾取概率倍率」缩放(据 LootHooks.cs:47-49)'
related:
  - "Amethyst'Heart"
  - "Abyss'sFlower"
  - 'anal_beads_tail_cat'
  - 'anal_beads'
notes: '占地 4×6,导出价 48(据数据):物品表这一行价格写的是 max,载入时套用奇珍的上限基价并打上无限出售标签(据 ItemSheet.cs:14-17、118-122)。品质固定为全新而非随机(据 ItemRegistry.cs:138-148)。'
---
