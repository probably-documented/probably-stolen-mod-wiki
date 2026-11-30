---
item_id: 'ce_phone_mainboard_brand'
mod: 'CyberElectronics'
usage:
  - type: 'craft'
    text: '品牌机型拆空后留下的主板：放回工作台、装回屏幕、电池、摄像头、排线与外壳，就恢复成拆出时的品牌整机；装机前它只占 2×3，不能当完整手机交付。'
    source: '据 CyberElectronics.decompiled.cs:69830-69847、72627-72636、25858-25960'
  - type: 'use'
    text: '作为整机核心提供性能加成：按来源机型从 +8% 到 +20%（小米 15 Ultra +8%、三星 S25 Ultra +10%、红魔 10 Pro +12%、苹果 16 Pro +14%、华为 Mate 70 Pro +16%）。主板修好、装在整机上时才生效。'
    source: '据 CyberElectronics.decompiled.cs:69773-69805'
sources:
  - source: '工作台拆机'
    detail: '只有小米 15 Ultra、苹果 16 Pro、华为 Mate 70 Pro、三星 S25 Ultra、红魔 10 Pro 这五个品牌机型拆空后变成 ce_phone_mainboard_brand；其余机型拆空后是通用主板。拆出时会记下来源机型与完好度。 (据 CyberElectronics.decompiled.cs:69678-69691、69830-69847)'
related:
  - 'ce_phone_mainboard'
  - 'ce_xiaomi_15_ultra'
  - 'ce_apple_16_pro'
  - 'ce_huawei_mate_70_pro'
  - 'ce_repair_kit_t1'
notes: '数据价 40、占 2×3，组别 phone；品牌主板部件按 round(40 × (0.1 + 0.009 × 完好度)) 估值，同完好度是通用主板的两倍。只有装回其余部件、变回整机后，才按手机计价和交付。 (据 components.json:63-72、CyberElectronics.decompiled.cs:69806-69820)'
---
