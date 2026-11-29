---
item_id: 'aq_fishing_rod'
mod: 'native_aquaculture_expansion'
usage:
  - type: 'use'
    text: '浅水钓点的「抛竿捕鱼」前提: 它和留有空位的活鱼箱都要放进选中的背包或左右口袋, 只在店内不算携带; 初始耐久 30, 每次浅水抛竿扣 1 点'
    source: '据 ExtensionItemDirectory.cs:121、FishingEquipment.cs:16-37、FishingRules.cs:5-7'
  - type: 'use'
    text: '每个钓点每晚最多抛 3 次, 所以一晚最多带走 3 点耐久; 剩余耐久不足 1 点时出海判定失败, 提示「渔具耐久不足」'
    source: '据 FishingLocations.cs:63-65、FishingRules.cs:27-31'
  - type: 'use'
    text: '身上同时有多根时, 系统只用耐久最高的那根, 其余不参与判定'
    source: '据 FishingEquipment.cs:28'
sources:
  - source: '水产供货商'
    detail: '设备轮换第一批出售, 即第 1、7、13……天那次来访; 前提是已向王尔德买下水产养殖拓展. (据 AquacultureSupplier.cs:14、AquacultureSupplier.cs:29-34)'
related:
  - 'aq_live_box'
  - 'aq_deep_rod'
  - 'aq_aquaculture_handbook'
notes: '基础价 80, 占地 4×1; 初始耐久 30, 数据里没有给出修理或补充耐久的方式(待补充). (据 ExtensionItemDirectory.cs:114、ExtensionItemDirectory.cs:121、ItemFootprints.cs:13)'
---
