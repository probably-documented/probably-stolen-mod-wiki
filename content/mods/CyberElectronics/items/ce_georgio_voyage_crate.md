---
item_id: 'ce_georgio_voyage_crate'
mod: 'CyberElectronics'
usage:
  - type: 'drag-target'
    text: '打开后是 8×6 的内容窗,出航带回的货物按格存放;箱体本身只占 1×1,进货和取货都直接拖进拖出.'
    source: '据 CyberElectronics/GeorgioCargoItems.cs:18-31'
  - type: 'story'
    text: '出航交货时按 Contents 逐件装箱,并打上 CE_GEORGIO_VOYAGE_GIFT 标签;读档时按记录的 Uid 找回箱内货物.'
    source: '据 CyberElectronics.Npcs.decompiled.cs:28992-29048、29110-29135'
  - type: 'limit'
    text: '图标沿用原版 eng_box 的 96×64 图,显示时被压成 1 格宽、2/3 格高;它和原版工程箱共用同一段交货代码.'
    source: '据 CyberElectronics/GeorgioCargoItems.cs:41-52;CyberElectronics.Npcs.decompiled.cs:28158-28170'
sources:
  - source: '乔治奥出航'
    detail: '出航准备把 eng_box 与 ce_georgio_voyage_crate 登记为同一种 96×64 货箱,交货时逐件装入 Contents;1.4.607 的出航清单只写 eng_box,物资箱本身要等清单引用这个 id 才会生成.(据 CyberElectronics.Npcs.decompiled.cs:28158-28170、28840-28890、28992-29048)'
    probability: '当前版本未列入出航清单'
related:
  - 'ce_3d_printer'
  - 'ce_component_upgrade_station'
  - 'ce_duanxiang_m1_phone'
notes: '价值 0,占 1×1;出航清单引用这个 id 时才会生成,箱内货物随存档保存.(据 CyberElectronics/GeorgioCargoItems.cs:18-31;CyberElectronics.Npcs.decompiled.cs:29035-29048)'
---
