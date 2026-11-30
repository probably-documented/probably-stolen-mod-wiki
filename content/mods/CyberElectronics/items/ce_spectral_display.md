---
item_id: 'ce_spectral_display'
mod: 'CyberElectronics'
usage:
  - type: 'showcase'
    text: '放进展示柜按显示器组加 20 点吸引力，是翻修液晶显示器 10 点的两倍；同类只取最高一件，柜里同时放两件显示器也只算 20 点。'
    source: '据 CyberElectronics.decompiled.cs:31989-32018、32024-32040'
  - type: 'showcase'
    text: '与音箱组的加成叠加：光幕显示器 20 点配相位共振音箱 10 点，展示柜总加成到 30；取出或卖掉显示器时这 20 点立刻撤销。'
    source: '据 CyberElectronics.decompiled.cs:32006-32018、32024-32040'
  - type: 'sell'
    text: '柜里只要有一件 ce_electronics 且总价值大于 0，每日买家就换成电子产品广告买家或电子产品回收商，无广告牌时各占一半；回收商按 ce_electronics 标签收货，预算 500 + 0~99 + 天数×100。'
    source: '据 CyberElectronics.decompiled.cs:80526-80536、21795-21840'
  - type: 'limit'
    text: '上层区专属：拾荒客与小偷的追加电子产品名单、下层翻新商都会跳过 upperDistrictOnly 的货，只有上层零件工具商的货单里会出现。'
    source: '据 CyberElectronics.decompiled.cs:28850-28895、21981、89197-89265'
sources:
  - source: '上层零件工具商'
    detail: '在上层客户池随机来访，普通间隔 2 到 5 天，摆电子产品广告牌时压到 1 到 3 天；它按 ce_electronics 上架外设，上层区专属件只走这一条线。(据 CyberElectronics.decompiled.cs:89180-89290、7903-7909)'
    probability: '上层区来访时'
related:
  - 'ce_refurbished_lcd_monitor'
  - 'ce_phase_speaker'
  - 'ce_pair_salvage_speakers'
  - 'ce_silence_headphones'
notes: '价值 580，占 4×3，稀有度 rare，catalog 里标了 upperDistrictOnly；显示器组 20、音箱组 10 是外设里唯一两组展示加成，单件最高就是这台。(据 CyberElectronics.Content.catalog.json:243-256；CyberElectronics.decompiled.cs:31989-32018)'
---
