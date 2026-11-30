---
item_id: 'ce_silence_headphones'
mod: 'CyberElectronics'
usage:
  - type: 'showcase'
    text: '放进展示柜，只要柜里 ce_electronics 总价值大于 0，每日买家就切成电子产品广告买家或电子产品回收商；这件价值 480，单独摆也够触发。'
    source: '据 CyberElectronics.decompiled.cs:80526-80536'
  - type: 'sell'
    text: '卖给招来的电子产品回收商，按当前价值 480 结算；外设没有手机的二手、锁定、报废状态，不参与那套故障扣款，轻微破损也按 ce_electronics 收。'
    source: '据 CyberElectronics.decompiled.cs:21795-21840；FeatureRules.cs:7-79'
  - type: 'limit'
    text: '视听组里只有音箱加吸引力（旧音箱 5、相位共振音箱 10），耳机本身是 0；它也不支持工作台拆修，工作台只认 11 款手机和两种手机主板。'
    source: '据 CyberElectronics.decompiled.cs:31989-32018、72304-72330'
sources:
  - source: '上层零件工具商'
    detail: '在上层客户池随机来访，普通间隔 2 到 5 天，摆电子产品广告牌时 1 到 3 天；它按 ce_electronics 上架外设，上层区专属的静场耳机只走这一条货单。(据 CyberElectronics.decompiled.cs:89180-89290、7903-7909)'
    probability: '上层区来访时'
related:
  - 'ce_repaired_headphones'
  - 'ce_phase_speaker'
  - 'ce_pair_salvage_speakers'
  - 'ce_spectral_display'
notes: '价值 480，占 3×3，稀有度 rare，catalog 里标了 upperDistrictOnly；同组的补缝耳机 190 是下层常见款，这台是上层专属的高价耳机，但两者都不加吸引力。(据 CyberElectronics.Content.catalog.json:271-284；CyberElectronics.decompiled.cs:31989-32018)'
---
