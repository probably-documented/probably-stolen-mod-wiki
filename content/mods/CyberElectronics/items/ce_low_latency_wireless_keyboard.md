---
item_id: 'ce_low_latency_wireless_keyboard'
mod: 'CyberElectronics'
title: ''
usage:
  - type: 'sell'
    text: '标价 520，仅次于光幕显示器的 580，是十件外设里的第二高；作为 ce_electronics 电脑外设卖给上门顾客或电子产品回收商，回收商只按品类收货，不看成色。'
    source: '据 CyberElectronics.decompiled.cs:22024-22050；CyberElectronics.Content.catalog.json:230-241'
  - type: 'showcase'
    text: '放进展示柜只算一件电子产品，用来把每日买家换成电子产品买家；宏键屏和无线链路是机型设定，不提供吸引力数值，键盘不在音箱与显示器的加成表里。'
    source: '据 CyberElectronics.decompiled.cs:31981-32008、80526-80536'
sources:
  - source: '上层区电子产品商人'
    detail: '上层区专属货，价值 520，只有上层区电子产品商人能出；它在上层区客户池随机来访。(据 CyberElectronics.decompiled.cs:7903-7909、89197-89262；CyberElectronics.Content.catalog.json:241)'
    probability: '每 2 到 5 天一次'
related:
  - 'ce_membrane_keyboard'
  - 'ce_falcon_wireless_mouse'
  - 'ce_spectral_display'
notes: '价格 520，占 4×2，稀有品质，upperDistrictOnly 为 true（据 CyberElectronics.Content.catalog.json:230-241）。属于电脑组而非 media 组，不参与吸引力加成；吸引力只取音箱与显示器各一件，最高合计 +30（据 CyberElectronics.decompiled.cs:31991-32008）。'
---
