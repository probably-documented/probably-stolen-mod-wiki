---
item_id: 'vbe_super_bioreactor'
mod: 'vanilla.brewing.expansion'
usage:
  - type: 'drag-target'
    text: '把超级酵母逐个拖到原版酵母生物反应器上, 每投一个记 1 点进度、tooltip 显示 n/3, 投满 3 个后原反应器原地变成超级酵母生物反应器, 酵母本体被吃掉'
    source: '据 Bioreactors.cs:48-59,99-119,156-167'
  - type: 'process'
    text: '当酵母用: 丢进酒瓶或 6L 水桶就按功率 4 结算, 普通配方 8 点进度两夜就能走完; 开酿后它会被退回原容器或货架, 不会销毁'
    source: '据 Bioreactors.cs:34;BrewStates.cs:141-152,509-521'
  - type: 'limit'
    text: '只走一条升级线: 已经投过合成酵母的反应器不能再投超级酵母, 两条计数各自最多 3, 混投会被拒绝'
    source: '据 Bioreactors.cs:90-96'
sources:
  - source: '升级原版反应器'
    detail: '以原版酵母生物反应器为模板改造: 投入 3 个超级酵母后原物销毁, 同名替换成这件, 自己必须同时拥有反应器和酵母（据 Bioreactors.cs:21-34,61-119）'
  - source: '调试生成'
    detail: '调试工具里有一条 NBE: super yeast bioreactor, 只在开发者调试菜单里出现, 正常游戏拿不到（据 DebugTools.cs:66-69）'
related:
  - 'vbe_synth_bioreactor'
  - 'vbe_wine_case'
  - 'vbe_recipe_book'
notes: '价格 300, 占地 2×2, 类型为日用品; 不带违禁品与非法酵母标签, 用它酿的酒也不会因它带上违禁品（据 Bioreactors.cs:31-43）'
---
