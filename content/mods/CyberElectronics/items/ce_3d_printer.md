---
item_id: 'ce_3d_printer'
mod: 'CyberElectronics'
usage:
  - type: 'craft'
    text: '摆进工作间并装上电池,往材料表投入塑料后可在面板选小瓶水/瓶装水/大瓶水;单次基础耗电 4,塑料分别扣 10/20/40 点,成品落在 6×4 输出格.'
    source: '据 CyberElectronics.decompiled.cs:50988-50996、51106-51120'
  - type: 'craft'
    text: '把 T1 到 T4 的打印芯片插进 1×1 芯片槽,才能打印对应档位的维修套组;每一份耗塑料与金属各 10×档位,芯片可反复取回.'
    source: '据 CyberElectronics.decompiled.cs:51030-51060、51106-51120'
  - type: 'process'
    text: '把电线、盒钉、废金属、金属锭或打印塑料拖进材料表,会按种类回收成塑料/金属点;表以 1000 点为满,每 250 点显示一档.'
    source: '据 CyberElectronics.decompiled.cs:51065-51101、51211-51235'
sources:
  - source: '手机商店'
    detail: '在手机「商店」的机器分类下单,机器每周期只上架 1 台,按当日报价等快递送达;加急另收 20%.(据 CyberElectronics.decompiled.cs:76112-76186、79668-79695、79702-79726)'
    probability: '每周期 1 台'
  - source: '手机维修用品商人'
    detail: '每周到店的维修用品商人除了工具、两种药剂、T1 芯片和完整玻璃,还会随机带一台机器,可能是组件打印机.(据 CyberElectronics.decompiled.cs:80227-80240、91100-91155)'
    probability: '每周 1 台,型号随机'
related:
  - 'ce_printer_module_t1'
  - 'ce_printer_module_t4'
  - 'ce_component_upgrade_station'
  - 'ce_repair_kit_t1'
notes: '价值 500,占 4×4;自带电池槽、1×1 芯片槽和 6×4 输出格,不装芯片只能打水,单次打印基础耗电 4 点.(据 CyberElectronics.Content.catalog.json:286-296;CyberElectronics.decompiled.cs:50988-50994、51160-51208)'
---
