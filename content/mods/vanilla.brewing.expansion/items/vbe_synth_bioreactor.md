---
item_id: 'vbe_synth_bioreactor'
mod: 'vanilla.brewing.expansion'
usage:
  - type: 'drag-target'
    text: '把合成酵母逐个拖到原版酵母生物反应器上, 每投一个记 1 点进度、tooltip 显示 n/3, 投满 3 个后原反应器原地变成合成酵母生物反应器, 酵母本体被吃掉'
    source: '据 Bioreactors.cs:48-59,99-119,156-167;YeastUpgradePatches.cs:9-24'
  - type: 'process'
    text: '当酵母用: 功率 2, 但它带非法酵母标签, 用它酿的酒会像投合成酵母一样带上违禁品; 开酿后它退回原容器或货架, 可反复使用'
    source: '据 Bioreactors.cs:34-38;BrewStates.cs:141-152,509-521'
  - type: 'limit'
    text: '只走一条升级线: 已经投过超级酵母的反应器不能再投合成酵母, 两条计数各自最多 3, 混投会被拒绝'
    source: '据 Bioreactors.cs:90-96'
sources:
  - source: '升级原版反应器'
    detail: '以原版酵母生物反应器为模板改造: 投入 3 个合成酵母后原物销毁, 同名替换成这件, 自己必须同时拥有反应器和酵母（据 Bioreactors.cs:21-45,61-119;YeastUpgradePatches.cs:9-24）'
  - source: '调试生成'
    detail: '调试工具里有一条 NBE: synthetic yeast bioreactor, 只在开发者调试菜单里出现, 正常游戏拿不到（据 DebugTools.cs:62-65）'
related:
  - 'vbe_super_bioreactor'
  - 'vbe_wine_case'
  - 'vbe_recipe_book'
notes: '价格 200, 占地 2×2, 类型为日用品, 比原版反应器的 250 便宜; 自带 1 级违禁品与非法酵母标签, 取走时会照常被检查（据 Bioreactors.cs:31-38;WineDirectory.cs:51）'
---
