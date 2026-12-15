---
item_id: 'gw_collapse_pure'
mod: 'deep_space_armory'
usage:
  - type: 'drag-target'
    text: '把纯坍缩液拖到坍塌液电池-性能或坍塌液电池-质量上，每次最多消耗 20 毫升；电池输出上限按消耗量每 2 毫升 +1（20 毫升时 +10，余数向下取整），同时把电池的升级计数加 1；不能拖到一次性坍塌液电池上。'
    source: '据 CollapsePure.cs:39-47、CollapseBatteries.cs:50-97'
  - type: 'use'
    text: '在物品格激活（双击）可平分这堆液体：要求已拥有且当前数量至少 2 毫升，原堆留下向上取整的一半，向下取整的一半装进新建的一堆放回当前库存。'
    source: '据 CollapsePure.cs:48-53、CollapsePure.cs:57-81'
  - type: 'craft'
    text: '作为机器配方原料：拿黑市、治安部或革命军系列芯片时，2 个电子元件、1 个金属锭加 20 毫升纯坍缩液可造 2 节坍塌液电池；其中黑市与治安部芯片还能用同一份材料造 2 节质量型。任意带系列芯片的数控机床都能用 1 个电子元件、1 个废金属加 20 毫升造 1 节一次性坍塌液电池。'
    source: '据 MachineRecipes.cs:47-143'
  - type: 'process'
    text: '可直接放进坍塌结晶槽的原料格（与含坍塌液的液体容器同列），每轮结晶反应消耗 10 毫升；结晶槽用完后检测存量，不够 10 毫升就停住等待补料。'
    source: '据 CollapseCrystallizer.cs:208-222、CollapseCrystallizer.cs:529-571、CollapseCrystallizer.cs:731-755'
sources:
  - source: '坍塌压缩机'
    detail: '把浓度 99.9% 以上的坍塌液装进原料格再点「压缩」即可制得：每毫升坍塌液耗电 0.5（向上取整、至少 1），单次最多处理 20 毫升，纯坍缩液按 1:1 收率（100%）产在产物格，同时按比例挤掉原料里的水；原料不足 1 毫升或浓度不够会拒绝（据 CollapseCompressor.cs:20-24、CollapseCompressor.cs:103-175、Localization/zh.csv:1560-1561）。'
related:
  - 'gw_collapse_compressor'
  - 'gw_collapse_crystallizer'
  - 'gw_collapse_seed_crystal'
  - 'gw_collapse_crystal'
notes: '价格 10、基准价 10 信用点/毫升、占 2×2；单堆初始 1 毫升，同种可叠到 20000 毫升且按毫升计数；带 IMPORTANT_TAG 与 IS_OWNED_TAG，违禁等级 3。源码常量 MinSplitMillilitres 为 2，激活拆分的门槛正是至少 2 毫升（据 CollapsePure.cs:9-13、CollapsePure.cs:25-36、CollapsePure.cs:48-81）。'
---
