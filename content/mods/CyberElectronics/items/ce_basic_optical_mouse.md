---
item_id: 'ce_basic_optical_mouse'
mod: 'CyberElectronics'
usage:
  - type: 'showcase'
    text: '放进展示柜,只要柜里的 ce_electronics 总价值大于 0,每日买家就切成电子产品买家;这件价值 120,单独放也能触发.'
    source: '据 CyberElectronics.decompiled.cs:80526-80536'
  - type: 'sell'
    text: '卖给展示柜招来的电子产品回收商;回收商按 ce_electronics 标签收货,破损件也收,预算为 500+0 到 99+天数×100.'
    source: '据 CyberElectronics.decompiled.cs:21795-21835'
  - type: 'limit'
    text: '鼠标不参与工作台拆修,也不加展示吸引力;吸引力只由旧音箱/相位音箱和翻修液晶/光幕显示器两组各取最高一件.'
    source: '据 CyberElectronics.decompiled.cs:31981-32010、72304-72330'
sources:
  - source: '拾荒客'
    detail: '原版拾荒客供货后有 35% 概率追加 1 到 2 件电子产品;鼠标属于 computer 组且不是上层区专属,会被抽到.(据 CyberElectronics.decompiled.cs:28841-28895)'
    probability: '35%'
  - source: '小偷'
    detail: '原版小偷供货后有 45% 概率追加 1 到 2 件,赃物标记不影响外设,同样可能带这只鼠标.(据 CyberElectronics.decompiled.cs:28841-28895)'
    probability: '45%'
  - source: '分区供货商'
    detail: '下层翻新商与上层零件工具商都按 ce_electronics 上架外设;两位供货商按客户池随机来访,普通间隔 2 到 5 天,摆广告牌时 1 到 3 天.(据 CyberElectronics.decompiled.cs:89180-89290、7903-7909)'
related:
  - 'ce_falcon_wireless_mouse'
  - 'ce_membrane_keyboard'
  - 'ce_repaired_headphones'
  - 'ce_spectral_display'
notes: '价值 120,占 2×2,稀有度 common;不是上层区专属,拾荒客、小偷和两位分区供货商都能带.(据 CyberElectronics.Content.catalog.json:146-156)'
---
