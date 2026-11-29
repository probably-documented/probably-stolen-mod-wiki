---
item_id: 'aq_fish_medicine'
mod: 'native_aquaculture_expansion'
usage:
  - type: 'drag-target'
    text: '把一支鱼药拖到自己拥有的生病活鱼身上: 立刻清掉感染, 并把免疫期写到当天 +2 天; 用一次消耗一支'
    source: '据 FishMedicine.cs:24-47、ExtensionItemDirectory.cs:94-102'
  - type: 'limit'
    text: '只认带感染标记的活鱼, 别的物品和健康的鱼都不接受; 它不治外伤掉的血, 也不解决饥饿、水质和断电'
    source: '据 FishMedicine.cs:7-22、ExtensionItemDirectory.cs:93'
  - type: 'limit'
    text: '缸里活力低于 30 时每晚按 12% 判定感染, 同缸已有一条病鱼再 +25%; 治完仍要把活力拉回 30 以上, 否则很快复发'
    source: '据 EcologyRules.cs:55-57'
sources:
  - source: '水产供货商'
    detail: '常备物资, 每次来访的货单里都有一支, 不受设备轮换批次影响. (据 AquacultureSupplier.cs:47-56)'
related:
  - 'aq_pressure_chamber'
  - 'aq_sea_clam'
  - 'aq_fishing_rod'
  - 'aq_aquaculture_handbook'
notes: '基础价 35, 占地 1×1, 不可堆叠; 一次只能治一条鱼, 大规模感染要一支一支点. (据 ExtensionItemDirectory.cs:89-92、ItemFootprints.cs:44)'
---
