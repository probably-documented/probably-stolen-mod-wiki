---
item_id: 'gw_epiphyllum_seed'
mod: 'deep_space_armory'
usage:
  - type: 'process'
    text: '放进水培机当种子：每次生长结算若耐久未满 100，就从水槽水体混合液里最多取 200 mL×水分利用倍率；按取走的坍塌液量加耐久，每 mL 坍塌液 +1 点（至少 +1，封顶剩余缺口），坍塌液不会烧伤这株作物（其他作物会按 CollapseFluidRules 扣血）；耐久到 100 后下一次结算把植株移到产物格并结束水培进度，产物格被占则留在原位等空位。'
    source: '据 CollapseEpiphyllum.cs:44-46、CollapseEpiphyllum.cs:224-298、CollapseEpiphyllum.cs:154-202、CollapseFluidPlantDamagePatch.cs:10-18'
  - type: 'drag-target'
    text: '拖到可接受的机器上催动一次运转：要求双方都已拥有、机器满足 MachineTurboBoosterAdv 的加速条件（STANDARD_MACHINE_TAG 或 TURBO_BOOST_ELIGIBLE_TAG）、昙花耐久至少 10；使用后扣 10 点耐久并调用 BoostMachine，立即触发目标机器的一次 onCycleEndEarly/onCycleEnd 结算。'
    source: '据 CollapseEpiphyllum.cs:97-138、MachineTurboBoosterAdv.cs:46-55、MachineTurboBoosterAdv.cs:156-160'
  - type: 'limit'
    text: '源码里储量与放电是死代码：Discharge() 没有任何调用点，唯一写入 GW_EPI_STORED_UL 的 Make 只在拔除补丁里以 0 调用，所以 tooltip 里的储量恒为 0 mL、开花判定与向相邻可充电机器放电（每 mL 15 电）在本版本都不会发生；拔除或收获时会按当前耐久返还一颗新种子，优先放产物格，其次直接放上柜台。'
    source: '据 CollapseEpiphyllum.cs:13-23、CollapseEpiphyllum.cs:82-95、CollapseEpiphyllum.cs:204-222、CollapseEpiphyllum.cs:300-353、CollapseEpiphyllumRemovePatch.cs:14-86、CollapseEpiphyllumTooltipPatch.cs:11-26'
sources:
  - source: '梦想家'
    detail: '梦想家到店时固定摆 1 颗昙花种子，同时带结晶槽、压缩机、香水和 2 到 3 颗晶种；首次开店第 6 天必来，之后每日 5% 概率自然到访，电话召唤冷却 2 天（据 Suppliers.cs:572-589、Suppliers.cs:2995-3002、NaturalVisits.cs:65、DreamerPhone.cs:162-174）。'
    probability: '每次到店必带 1 颗；自然到访每日 5%'
related:
  - 'gw_collapse_pure'
  - 'gw_collapse_crystallizer'
  - 'gw_collapse_seed_crystal'
  - 'gw_collapse_crystal'
  - 'gw_dreamer_note'
notes: '价格 300、占 2×3；物品类型 SEED，耐久上限 100，创建即拥有；水培定义养分参数 100/100/25、水需求 0、污染 0、先天基因 simple_genome×2（据 CollapseEpiphyllum.cs:56-80）。'
---
