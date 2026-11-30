---
item_id: 'ce_component_upgrade_station'
mod: 'CyberElectronics'
usage:
  - type: 'use'
    text: '摆进工作间并装上电池,把组件放中间槽、强化剂和保险剂各放一侧,启动后按当前等级掷成功率,成功升 1 级、大成功升 2 级.'
    source: '据 CyberElectronics.decompiled.cs:37008-37045、37410-37460'
  - type: 'process'
    text: '成功率从 1 级的 100% 起每 9 级减半,再乘品质系数与强化剂的 1.25 倍;失败掉 1 级,放了保险剂则维持原级.'
    source: '据 CyberElectronics.decompiled.cs:37020-37060、37970-38020'
  - type: 'use'
    text: '手机部件要先修好并拆出来才能放上台;部件满级且品质还没到顶时,强化会把品质推高一档,芯片与部件共用同一台机器.'
    source: '据 CyberElectronics.decompiled.cs:37020-37060、63700-63780'
sources:
  - source: '手机商店'
    detail: '在手机「商店」的机器分类下单,机器每周期只上架 1 台;价格按 650 的基础价值报价,加急另收 20%.(据 CyberElectronics.decompiled.cs:76112-76186、79668-79695、79702-79726)'
    probability: '每周期 1 台'
  - source: '手机维修用品商人'
    detail: '每周到店的维修用品商人会随机带一台机器,组件强化台也在可选机器里.(据 CyberElectronics.decompiled.cs:80227-80240、91100-91155)'
    probability: '每周 1 台,型号随机'
related:
  - 'ce_enhancement_reagent'
  - 'ce_insurance_reagent'
  - 'ce_printer_module_t1'
  - 'ce_3d_printer'
notes: '价值 650,占 4×3,稀有度 rare;自带电池槽,每次尝试扣基础 4 点电,随机器效率与性能最低降到 1 点.(据 CyberElectronics.Content.catalog.json:396-398;CyberElectronics.decompiled.cs:37029-37032)'
---
