---
item_id: 'dsc_clinic_preparation_state_v1'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'drag-target'
    text: '接诊后点「准备」打开「用品 · 10×10」托盘，把原库存里的器械、义体、麻醉药和耗材拖进来；台面上的东西就是这台手术真正能用的全部材料。'
    source: '据 TestMod.cs:10863-10874、11003-11017'
  - type: 'limit'
    text: '只在非手术状态收物；一开台容器就锁住并从界面隐藏，术中不能取放，术前的排布决定这台手术能做什么。'
    source: '据 TestMod.cs:10927、5934-5950'
  - type: 'limit'
    text: '物品本身双击和点用都被禁用，也不能放进自己的托盘；每次进店按店铺 runID 重建，换存档或换店会按新记录重新读取。'
    source: '据 TestMod.cs:10870-10871、10881-10891、10927'
sources:
  - source: '接诊界面自动生成'
    detail: '打开准备页时由客户端创建并设为已拥有，不经商店、掉落或任务；内容存在存档键 DeepSpaceClinic.Preparation.v1 里，进店时按记录恢复。(据 TestMod.cs:10863-10922、10977-11000)'
related:
  - 'dsc_test_bench_v1'
  - 'dsc_clinic_scanner_station'
  - 'dsc_clinic_physician_license'
  - 'dsc_clinic_manual_torso'
  - 'dsc_test_supply_scan'
notes: '标价 0、占 2×2、容器 10×10；ConfigureMedicalGoods 跳过它，NOT_FOR_RESALE 不解除，不能当医疗用品出售（据 TestMod.cs:10863-10874、8777、8827）。'
---
