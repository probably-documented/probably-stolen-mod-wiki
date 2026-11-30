---
item_id: 'ce_phone_mainboard'
mod: 'CyberElectronics'
usage:
  - type: 'craft'
    text: '手机在工作台上被拆到只剩主板时，整机就变成这块 2×3 的主板；把它放回工作台并把屏幕、电池、摄像头、排线、外壳等装齐，它又变回拆出时的那款整机。板子本身也是可修部件，完好度低时用维修套组修。'
    source: '据 CyberElectronics.decompiled.cs:69830-69847、72627-72636、25858-25960'
  - type: 'use'
    text: '主板记着拆出它的原机型，装成整机后按来源机型给性能加成：断巷 M1 +2%、灰壳 +4%、墨页/折叠 +6%、小米 15 Ultra +8%、三星 S25 Ultra +10%、红魔 10 Pro +12%、苹果 16 Pro +14%、华为 Mate 70 Pro +16%、夜线 +18%、银环 +20%。主板部件坏掉时不加成。'
    source: '据 CyberElectronics.decompiled.cs:69773-69805'
sources:
  - source: '工作台拆机'
    detail: '把手机拆空（各活动部件与外壳都不在）时，物品标识会从原机型改成 ce_phone_mainboard；拆出主板时会记下来源机型与完好度。非品牌机型（断巷 M1、灰壳、墨页、折叠、夜线、银环）都归通用主板。 (据 CyberElectronics.decompiled.cs:69830-69847、69678-69691)'
related:
  - 'ce_phone_mainboard_brand'
  - 'ce_duanxiang_m1_phone'
  - 'ce_silverring_holo_phone'
  - 'ce_repair_kit_t1'
notes: '数据价 20、占 2×3，组别 phone；主板部件按 round(20 × (0.1 + 0.009 × 完好度)) 估值，完好度 100 时为 20、接近 0 时只剩 2，整机报价再叠加其余部件。 (据 components.json:51-60、CyberElectronics.decompiled.cs:69806-69808、64333-64337)'
---
