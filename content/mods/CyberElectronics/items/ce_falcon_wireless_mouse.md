---
item_id: 'ce_falcon_wireless_mouse'
mod: 'CyberElectronics'
usage:
  - type: 'showcase'
    text: '放进展示柜,只要柜里的 ce_electronics 总价值大于 0,每日买家就换成电子产品广告买家或电子产品回收商;它是上层区货,价值 380,单独放也够触发.'
    source: '据 CyberElectronics.decompiled.cs:80526-80536'
  - type: 'sell'
    text: '卖给展示柜招来的电子产品回收商;回收商按 ce_electronics 标签收货,破损外设也收,成交按原版规则扣预算.'
    source: '据 CyberElectronics.decompiled.cs:21795-21835'
  - type: 'limit'
    text: '上层区专属,拾荒客、小偷与下层翻新商都不供这件;只有上层零件工具商的货单里会出现.'
    source: '据 CyberElectronics.decompiled.cs:28850-28870、89180-89290'
sources:
  - source: '上层零件工具商'
    detail: '上层区专属货只在零件工具商的货单里;该商人在上层客户池随机来访,普通间隔 2 到 5 天,摆电子产品广告牌时 1 到 3 天.(据 CyberElectronics.decompiled.cs:89180-89290、7903-7909)'
    probability: '上层区来访时'
related:
  - 'ce_basic_optical_mouse'
  - 'ce_low_latency_wireless_keyboard'
  - 'ce_spectral_display'
notes: '价值 380,占 2×2,稀有度 rare;catalog 里标了 upperDistrictOnly,拾荒客与下层供货商都会跳过它.(据 CyberElectronics.Content.catalog.json:216-228;CyberElectronics.decompiled.cs:28850-28870)'
---
