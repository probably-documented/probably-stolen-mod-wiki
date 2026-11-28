---
item_id: 'rld_shengdi_wine'
mod: red_light_district
title: ''
usage:
  - type: 'drink'
    text: '可直接饮用：成品登记为酒精、化学物质与奢侈品三类，并按可饮用酒初始化（参数 8）；酒质评分由酒标档位折算成 1 到 6 分'
    source: '据 KuchikamiWine.cs:1458-1521、1489'
  - type: 'age'
    text: '可陈化（陈化参数 3），放着不动也能继续提升；陈化后的具体收益由游戏本体的陈化系统结算，本 mod 不另写规则'
    source: '据 KuchikamiWine.cs:1494-1500'
  - type: 'trade'
    text: '价值 100，占 2×2 格，带 3 级违禁标记；可以按该价值出售，也容易被治安部盯上'
    source: '据 KuchikamiWine.cs:42-54、1451-1457、1480-1497'
sources:
  - source: '口嚼酒发酵'
    detail: '空酒瓶加至少 749 ml 水、放入[[rld_kuchikami_yeast]]后启动发酵，2 个游戏日自动变成这瓶酒；酒标档位在启动时就按水质定死'
    probability: '水质达标记档，发酵本身不掷骰（据 KuchikamiWine.cs:862-920、964-1029、1171-1188）'
  - source: '数据'
    detail: '价值 100，占 2×2 格，分类为 ALCOHOL、SUBSTANCE、LUXURY_ITEM'
    probability: '固定值（据数据与 KuchikamiWine.cs:42-54）'
related:
  - 'rld_kuchikami_yeast'
  - 'rld_rice_grain'
  - 'rld_lucky_milk_mature'
notes: '成品瓶不再保留原来的酒标贴片，名称、描述、图标与价格都会被改写（据 KuchikamiWine.cs:1399-1563）。品质标签从 1 到 5 分别是粗桶劣酿、手工自酿、量产酒液、臻品窖藏、琼浆玉液；水质读不到时默认第 4 档（据 KuchikamiWine.cs:86、1374-1378）。'
---
