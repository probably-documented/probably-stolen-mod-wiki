---
item_id: 'ce_repaired_headphones'
mod: 'CyberElectronics'
usage:
  - type: 'showcase'
    text: '放进展示柜只当电子产品标记用:柜里的 ce_electronics 总价值大于 0 就会换成电子产品买家;视听设备没有吸引力加成,补缝耳机本身加 0.'
    source: '据 CyberElectronics.decompiled.cs:31981-32010、80526-80536'
  - type: 'sell'
    text: '卖给你招来的电子产品回收商,按当前价值 190 结算;外设没有手机的二手、锁定、报废状态,不参与那套故障扣款.'
    source: '据 CyberElectronics.decompiled.cs:21795-21835;FeatureRules.cs:7-79'
  - type: 'use'
    text: '要凑展示柜的电子产品总价值时可以先摆它,价值 190 比旧音箱高、比翻修显示器低,适合补足低于 300 的零头.'
    source: '据 CyberElectronics.Content.catalog.json:202-213;CyberElectronics.decompiled.cs:80526-80536'
sources:
  - source: '下层翻新商'
    detail: '属于视听设备,价值 190,不在上层区专属名单里,下层翻新商的货单里能刷到.(据 CyberElectronics.decompiled.cs:89220-89265;CyberElectronics.Content.catalog.json:202-213)'
  - source: '小偷'
    detail: '原版小偷供货后有 45% 概率追加 1 到 2 件电子产品,可能带外设.(据 CyberElectronics.decompiled.cs:7897-7913)'
    probability: '45%'
related:
  - 'ce_silence_headphones'
  - 'ce_pair_salvage_speakers'
  - 'ce_phase_speaker'
notes: '价值 190,占 3×3,稀有度 common;同组的静场降噪耳机也不加吸引力,视听设备里只有音箱能给展示柜加成.(据 CyberElectronics.Content.catalog.json:202-213;CyberElectronics.decompiled.cs:31981-32010)'
---
