---
item_id: 'ce_membrane_keyboard'
mod: 'CyberElectronics'
title: ''
usage:
  - type: 'sell'
    text: '标价 160，属于 ce_electronics 类的电脑外设；上门顾客可按标价买走，电子产品回收商也按 ce_electronics 收货，不看成色，只看品类和当前价值。'
    source: '据 CyberElectronics.decompiled.cs:22024-22050；CyberElectronics.Content.catalog.json:160-171'
  - type: 'showcase'
    text: '放进展示柜可让每日买家切换成电子产品买家；但它不是音箱或显示器，不提供任何吸引力加成，吸引力只认两款音箱和两款显示器。'
    source: '据 CyberElectronics.decompiled.cs:31981-32008、80526-80536'
sources:
  - source: '下层区电子产品商人'
    detail: '2 到 5 天随机来访，摆广告牌时 1 到 3 天；它只进类型为 ce_electronics 的货，160 的厚膜键盘落在下层区的价位里。(据 CyberElectronics.decompiled.cs:7903-7909、89197-89207)'
    probability: '每 2 到 5 天一次'
related:
  - 'ce_low_latency_wireless_keyboard'
  - 'ce_basic_optical_mouse'
  - 'ce_refurbished_lcd_monitor'
notes: '价格 160，占 4×2，普通品质，不是上层区专属（据 CyberElectronics.Content.catalog.json:160-171）。没有耐久或成色状态，卖出价只看当前价值；吸引力只由两款显示器与两款音箱提供，键盘不在加成表里（据 CyberElectronics.decompiled.cs:31991-32008）。'
---
