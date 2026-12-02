---
item_id: 'ce_refurbished_lcd_monitor'
mod: 'CyberElectronics'
usage:
  - type: 'showcase'
    text: '放进展示柜时吸引力 +10,算显示器组;同组只取最高加成,和光幕高刷显示器同时摆只按 20 算,音箱组另算,两组叠加后最高 +30.'
    source: '据 CyberElectronics.decompiled.cs:31981-32010'
  - type: 'showcase'
    text: '取出或售出后加成立刻撤销;它同时是 ce_electronics,柜里只要有一件且总价值大于 0,每日买家就会换成电子产品买家.'
    source: '据 CyberElectronics.decompiled.cs:32024-32040、80526-80536'
  - type: 'sell'
    text: '可以直接卖给展示柜招来的电子产品回收商,按当前价值 280 结算;它没有手机那套二手、锁定、屏破、报废状态,不吃故障扣款.'
    source: '据 CyberElectronics.decompiled.cs:21795-21835;FeatureRules.cs:7-79'
sources:
  - source: '下层翻新商'
    detail: '属于电脑外设,价值 280 且不在上层区专属名单里,下层翻新商的货单里能刷到;上层零件工具商也卖外设.(据 CyberElectronics.decompiled.cs:89220-89265;CyberElectronics.Content.catalog.json:174-185)'
  - source: '拾荒客'
    detail: '原版拾荒客供货后有 35% 概率追加 1 到 2 件电子产品,可能带外设.(据 CyberElectronics.decompiled.cs:7897-7913、28850-28898)'
    probability: '35%'
related:
  - 'ce_spectral_display'
  - 'ce_pair_salvage_speakers'
  - 'ce_basic_optical_mouse'
notes: '价值 280,占 4×3,稀有度 uncommon;显示器组里低档的一件,加成 +10,高档的光幕高刷是 +20.(据 CyberElectronics.Content.catalog.json:174-185;CyberElectronics.decompiled.cs:31981-32010)'
---
