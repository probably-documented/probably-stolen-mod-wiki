---
item_id: 'gw_collapse_seed_crystal'
mod: 'deep_space_armory'
usage:
  - type: 'process'
    text: '放进坍塌结晶槽的晶种格并点「开始」：要求晶种在格、电池能供当前压力档电量、原料格非空。启动后第一次周期结算销毁晶种并替换成大小 1、纯度继承晶种的 gw_collapse_crystal，同一次结算就吃 10 mL 原料继续生长；新晶种自带纯度 0，tooltip 显示 0.0。'
    source: '据 CollapseCrystallizer.cs:420-445、CollapseCrystallizer.cs:529-571、CollapseCrystal.cs:122-143、CollapseCrystalTooltipPatch.cs:50-58'
  - type: 'limit'
    text: '晶种在结晶槽生长中（GW_CRY_STATE_INT=1）拿不出来：mayInventoryRemoveItemFunc 在父物品是结晶槽且状态为 1 时返回 false；机器关闭或空闲后才能取出。'
    source: '据 CollapseCrystal.cs:136-140、CollapseCrystallizer.cs:251-259'
  - type: 'sell'
    text: '基准价固定 120，不随纯度变化；它是 MATERIAL，带 IMPORTANT_TAG，纯度只写进标签供结晶槽继承并在 tooltip 显示。'
    source: '据 CollapseCrystal.cs:122-143、CollapseCrystal.cs:266-277、CollapseCrystalTooltipPatch.cs:50-58'
sources:
  - source: '梦想家'
    detail: '梦想家到店时固定摆 2 到 3 颗晶种（2 + Roll(2)），同时还会带结晶槽、压缩机、香水与昙花种子；她首次在开店第 6 天必来，之后每天 5% 概率自然到访，电话召唤冷却 2 天（据 Suppliers.cs:572-589、Suppliers.cs:2995-3002、NaturalVisits.cs:65、DreamerPhone.cs:162-174）。'
    probability: '每次到店必带 2 到 3 颗；自然到访每日 5%'
  - source: '铁血工造服务「坍塌试验套件」'
    detail: '服务板 5000 资金购买后一次给 2 颗晶种，另附压缩机、结晶槽与 6 L 30% 坍塌液水箱（据 ServiceBoard.cs:74-81、ServiceBoard.cs:849-899）。'
related:
  - 'gw_collapse_crystal'
  - 'gw_collapse_crystallizer'
  - 'gw_collapse_compressor'
  - 'gw_collapse_pure'
  - 'gw_anti_rad_agent'
notes: '价格 120、占 1×1；物品类型 MATERIAL，带 IMPORTANT_TAG，创建即设为已拥有；创建时 SetPurity 写 0，纯度标签 GW_CRYSTAL_PURITY_TENTHS_INT 与 GW_CRYSTAL_PURITY_INT 都可用（据 CollapseCrystal.cs:122-143）。'
---
