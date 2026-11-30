---
item_id: 'ce_samsung_s25_ultra'
mod: 'CyberElectronics'
usage:
  - type: 'use'
    text: '属于 11 款可上台机型,也是全身屏名单里的四款之一:换壳必须用全身屏手机外壳,普通外壳装不上;拆机仍从吸盘取壳开始,屏幕挂在外壳下.'
    source: '据 CyberElectronics/Catalog.cs:78-99;CyberElectronics.decompiled.cs:72294-72340'
  - type: 'sell'
    text: '按价值、50×数量、组件估值减故障扣款取最高报价;这台标价 340,状态扣款依次为二手 -50、锁定 -50、屏或膜 -30、报废 -100,扣到最低也按 50 收.'
    source: '据 CyberElectronics.decompiled.cs:61542-61635;FeatureRules.cs:7-79'
  - type: 'showcase'
    text: '放进展示柜作为 ce_electronics 计入总价值,只要总价值大于 0 就会把每日买家换成电子产品买家或电子产品广告买家.'
    source: '据 CyberElectronics.decompiled.cs:80526-80536'
sources:
  - source: '小偷'
    detail: '原版小偷供货后有 45% 概率追加 1 到 2 件电子产品,赃物手机不受 300 上限,标价 340 的三星要靠这条线越过门槛.(据 CyberElectronics.decompiled.cs:7897-7913、28850-28898)'
    probability: '45%'
  - source: '分区供货商'
    detail: '下层翻新商与上层零件工具商按机型收全部 11 款手机,两台供货商都可能带这台;机况与性能按各自的骰子生成.(据 CyberElectronics.decompiled.cs:89180-89265)'
related:
  - 'ce_xiaomi_15_ultra'
  - 'ce_redmagic_10_pro'
  - 'ce_phone_mainboard_brand'
notes: '价值 340,占 2×3,稀有度 rare;全身屏机型,外壳与屏幕都按全身屏结构走;标价超过 300,拾荒客追加线带不来.(据 CyberElectronics.Content.catalog.json:94-104;CyberElectronics/Catalog.cs:78-99)'
---
