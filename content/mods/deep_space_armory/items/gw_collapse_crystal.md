---
item_id: 'gw_collapse_crystal'
mod: 'deep_space_armory'
usage:
  - type: 'process'
    text: '在坍塌结晶槽的晶种格里生长：每次周期结算消耗 10 mL 原料（gw_collapse_pure 按 mL 扣，液体容器用 RemoveMl 取 10 mL）与按压力档 4/8/16 点电（效率模组可减）；温度决定增益，size 增量 = (1+35×t^1.5)×压力系数×催化剂倍率×性能加成，purity 增量 = 24×(1−t)^1.5×压力纯度系数(1.0/1.3/1.7)×催化剂倍率×质量加成，其中 t=(目标温度−100)/2900，夹在 0 到 1；大小封顶 100 时写 GW_CRYSTAL_SET_INT 并令结晶槽进入 state 2 永久停止，纯度封顶 100.0。'
    source: '据 CollapseCrystallizer.cs:455-623、CollapseCrystallizer.cs:625-676、CollapseCrystal.cs:158-197'
  - type: 'craft'
    text: '作为便携数控机床里两条坍塌配方的原料（任意带系列芯片都能看到）：配成 1 颗结晶可造抗坍塌辐射剂（工作量 40，产出 2+size/25 支、按纯度定Ⅰ到Ⅳ档）或坍塌净水器（工作量 50，另需金属锭 1，产出 1+(size+purity)/50 台、上限 5 台）。'
    source: '据 MachineRecipes.cs:104-128、MachineController.cs:632-683、AntiRadAgent.cs:47-81、CollapseFilter.cs:185-189'
  - type: 'sell'
    text: '价值按大小和纯度实时重算：600×尺寸系数×纯度系数；尺寸小于 34 系数 1.0、34 到 66 为 1.5、67 以上为 3.0；纯度低于 20 系数 0.5、20 到 39 为 1.0、40 到 59 为 1.5、60 到 79 为 2.5、80 以上为 4.0；所以默认 50/50 是 1350，理论区间 300 到 7200。'
    source: '据 CollapseCrystal.cs:41-120、CollapseCrystal.cs:188-197、CollapseCrystal.cs:284-287'
sources:
  - source: '坍塌结晶槽培育'
    detail: '晶种在结晶槽启动后第一次结算会替换成大小 1 的晶体，之后每夜消耗 10 mL 原料与电量按温度、压力、催化剂和模组加成成长；默认目标温度 1300°C、常压，纯度与大小同时涨，大小到 100 即定型停机（据 CollapseCrystallizer.cs:529-614、CollapseCrystal.cs:41-120）。'
related:
  - 'gw_collapse_seed_crystal'
  - 'gw_collapse_crystallizer'
  - 'gw_collapse_pure'
  - 'gw_anti_rad_agent'
  - 'gw_collapse_filter'
notes: '基础价 600，数据里的 1350 是默认 50/50 中晶的价格；占格按阶段变化，小晶 3×2、中晶与大晶 3×3；类型 MATERIAL、REFINED_MATERIAL、LUXURY_ITEM，违禁等级 2；带 GW_CRYSTAL_SIZE_INT、GW_CRYSTAL_PURITY_TENTHS_INT、GW_CRYSTAL_PURITY_INT、GW_CRYSTAL_STAGE_INT 等标签；生长中（结晶槽 state 1）不能取出（据 CollapseCrystal.cs:21-29、CollapseCrystal.cs:158-221、CollapseCrystal.cs:172-176）。'
---
