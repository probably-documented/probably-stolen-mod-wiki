---
item_id: 'aq_live_box'
mod: 'native_aquaculture_expansion'
usage:
  - type: 'use'
    text: '浅水出海的两件必备装备之一：把钓竿和留有空位的活鱼箱放进选中的背包或随身口袋，夜间地图才开浅水钓点；每次抛竿消耗 1 点钓竿耐久'
    source: '据 FishingRules.cs:9-37;AquacultureHandbook.cs:215'
  - type: 'process'
    text: '箱内 6×4 格，可暂存活鱼、鱼尸和打捞物，不能放容器；它只解决运输，不提供生长、投喂与繁殖条件'
    source: '据 ExtensionItemDirectory.cs:136-156'
  - type: 'limit'
    text: '活鱼在箱里过夜按最大健康扣血：普通鱼 10%，深海鱼 20%；新捕获的海贝和海螺新鲜度 -2；健康扣到 0 鱼就死了'
    source: '据 DailyTransport.cs:76-112,59-70'
sources:
  - source: '水产供货商普通批次'
    detail: '和腌制台、便携钓竿同一批出售，批次按（天数 - 1）÷ 3 的结果轮换；供货商第 1、4、7……天来访，普通批次大约每 6 天轮到一次；据 AquacultureSupplier.cs:14,27-41'
    probability: '每次来访 1 件'
related:
  - 'aq_fishing_rod'
  - 'aq_pressure_live_box'
  - 'aq_marine_snail'
  - 'aq_pressure_chamber'
notes: '价格 95，占 3×3 格；带 CONTAINER_TAG、NESTABLE_DEVICE_TAG 和 AQ_LIVE_BOX_TAG，不能嵌套，箱口只收活体、鱼尸与海捞物，普通货物放不进去（据 ExtensionItemDirectory.cs:141-153;ItemFootprints.cs:20-23）。'
---
