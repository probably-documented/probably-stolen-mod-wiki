---
item_id: 'vbe_champagne_bottle'
mod: 'vanilla.brewing.expansion'
usage:
  - type: 'use'
    text: '右键打开酿造窗口, 内有 6×4 的原料格与开始发酵按钮; 只有荧光梅、苏打汽水/能量饮料和带酵母标签的物品能放进去, 瓶内需灌满至少 1000 ml 水'
    source: '据 ChampagneBottle.cs:54-79;ChampagneBrew.cs:13-43,68-72'
  - type: 'process'
    text: '原料格中至少有 1 颗荧光梅和 1 瓶苏打汽水或能量饮料、没有混入其他原料时点开始发酵, 瓶子变为发酵中的“日光”香槟并锁定为进度 4 的配方, 每夜按酵母功率推进; 用合成酵母会让成品带中级违禁品且无法陈化'
    source: '据 ChampagneBrew.cs:45-159,235-290;BrewStates.cs:219-239,268-271'
  - type: 'limit'
    text: '开酿后瓶子带上 VBE_STATE 标记, 原版的倒空与重置空瓶操作都会被拦截, 不能把发酵中或已完成的香槟变回空瓶'
    source: '据 WineBottlePatches.cs:59-76'
sources:
  - source: '熔炉烧制空瓶'
    detail: '熔炉通电且产物格为空时, 在原料格放 6 个空瓶（空啤酒瓶, 或 WINE_CONTAINER_STATE 为 0 的空酒瓶）等一个冶炼周期, 消耗这 6 个空瓶并在产物格生成 4 个香槟酒瓶（据 FurnacePatches.cs:46-54,79-94,96-146）'
related:
  - 'vbe_recipe_book'
  - 'vbe_wine_case'
  - 'vbe_synth_bioreactor'
  - 'vbe_super_bioreactor'
notes: '价格 20, 占地 2×4, 类型为日用品; 容量 1000 ml 且移除原版酒瓶容器标签, 改为普通液体容器（据 ChampagneBottle.cs:32-34,42-52）; 发酵中价值 12, 成品基础价 275、每天陈化 +6（据 ChampagneBrew.cs:205,248;BrewRules.cs:1032-1039）'
---
