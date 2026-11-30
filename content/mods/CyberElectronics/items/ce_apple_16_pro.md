---
item_id: 'ce_apple_16_pro'
mod: 'CyberElectronics'
usage:
  - type: 'use'
    text: '属于 11 款可上台机型之一,先吸盘取壳再拆八类部件;它是全身屏机型,换壳要用全身屏手机外壳,主板按品牌主板记录来源,来源为苹果 16 Pro 时整机性能 +14%.'
    source: '据 CyberElectronics.decompiled.cs:72304-72330、69770-69790;CyberElectronics/Catalog.cs:78-108'
  - type: 'sell'
    text: '卖给展示柜招来的电子产品回收商;报价取当前价值、50×数量、组件估值减故障扣款三者最高.二手标记只在外壳完好度高于 90 时消失,之后按翻新机计价.'
    source: '据 CyberElectronics.decompiled.cs:21795-21835、25920-25937;FeatureRules.cs:59-79'
  - type: 'showcase'
    text: '放进展示柜,只要柜里的 ce_electronics 总价值大于 0,每日买家就换成电子产品广告买家或电子产品回收商.'
    source: '据 CyberElectronics.decompiled.cs:80526-80536'
sources:
  - source: '拾荒客'
    detail: '原版拾荒客供货后有 35% 概率追加 1 到 2 件电子产品,非赃物手机价值不得超过 300;苹果 16 Pro 标价正好 300,压在准入线上.(据 CyberElectronics.decompiled.cs:28841-28895)'
    probability: '35%'
  - source: '小偷'
    detail: '原版小偷供货后有 45% 概率追加 1 到 2 件,赃物手机不受 300 上限,所以超过 300 的机型也能从这条线进来.(据 CyberElectronics.decompiled.cs:28850-28895)'
    probability: '45%'
  - source: '分区供货商'
    detail: '下层翻新商与上层零件工具商都按机型收全部 11 款手机;下层 90% 是二手、30% 报废,性能取两次 35 到 85 中较低的一次,上层则只有 10% 二手.(据 CyberElectronics.decompiled.cs:89180-89265)'
related:
  - 'ce_phone_mainboard_brand'
  - 'ce_duanxiang_m1_phone'
  - 'ce_foldlight_dual_phone'
notes: '价值 300,占 2×3,稀有度 uncommon;出厂部件等级 12,主板来源加成 14%;全身屏与品牌主板两项都按这款机型走.(据 CyberElectronics.Content.catalog.json:81-91;CyberElectronics.decompiled.cs:63680-63696、69770-69790)'
---
