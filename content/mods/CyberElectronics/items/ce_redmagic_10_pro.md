---
item_id: 'ce_redmagic_10_pro'
mod: 'CyberElectronics'
usage:
  - type: 'use'
    text: '属于 11 款可上台机型;先用吸盘取壳,再按电池、主板、充电小板、排线、屏幕、芯片、摄像头、外壳八类拆件.它不在全身屏名单里,换壳用非全身屏手机外壳.'
    source: '据 CyberElectronics.decompiled.cs:72304-72340;CyberElectronics/Catalog.cs:78-99'
  - type: 'sell'
    text: '卖给展示柜招来的电子产品回收商;报价取当前价值、50×数量、组件估值减故障扣款三者最高,二手 -50、锁定 -50、屏或膜破损 -30、报废 -100,最低仍按 50 结算.'
    source: '据 CyberElectronics.decompiled.cs:61542-61635;FeatureRules.cs:7-79'
  - type: 'showcase'
    text: '摆进展示柜时按 ce_electronics 计数;柜里电子产品总价值大于 0,每日买家就换成电子产品买家,没有广告牌时在广告买家与回收商之间各一半抽取.'
    source: '据 CyberElectronics.decompiled.cs:80526-80536'
sources:
  - source: '小偷'
    detail: '原版小偷供货后有 45% 概率追加 1 到 2 件电子产品,赃物手机不受 300 价值上限,标价 480 的红魔只能从这类高价货源进来.(据 CyberElectronics.decompiled.cs:7897-7913、28850-28898)'
    probability: '45%'
  - source: '分区供货商'
    detail: '下层翻新商与上层零件工具商都按机型收全部 11 款手机;下层 90% 是二手、30% 报废、性能取两次 35 到 85 中较低的一次,上层只有 10% 二手、性能取较高的一次.(据 CyberElectronics.decompiled.cs:89180-89265)'
related:
  - 'ce_samsung_s25_ultra'
  - 'ce_huawei_mate_70_pro'
  - 'ce_phone_mainboard_brand'
notes: '价值 480,占 2×3,稀有度 epic;标价超过 300,拾荒客的追加货带不来,只能等小偷或分区供货商带进来.(据 CyberElectronics.Content.catalog.json:133-143;CyberElectronics.decompiled.cs:28841-28855)'
---
