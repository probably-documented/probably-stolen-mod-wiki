---
item_id: 'ce_foldlight_dual_phone'
mod: 'CyberElectronics'
usage:
  - type: 'use'
    text: '双折叠机型有专用折叠电路布局:底图 216×216,8 个部件槽按折叠形态排;上台后仍拆同样八类部件,但别的机型不能套这套槽位.'
    source: '据 CyberElectronics.decompiled.cs:69528-69550、72355-72372'
  - type: 'sell'
    text: '回收报价取当前价值、50×数量、组件估值减故障扣款三者最高;350 的标价已高过拾荒客非赃物手机的 300 上限,非赃物只能走别的渠道.'
    source: '据 FeatureRules.cs:59-79;CyberElectronics.decompiled.cs:28850-28857'
  - type: 'showcase'
    text: '放进展示柜可把每日买家切成电子产品买家;整机修好后也能直接卖给展示柜招来的回收商,按 ce_electronics 标签收货.'
    source: '据 CyberElectronics.decompiled.cs:80526-80536、21795-21835'
sources:
  - source: '小偷'
    detail: '原版小偷供货后有 45% 概率追加 1 到 2 件,赃物手机不受 300 上限,350 的折叠机可以这样进来.(据 CyberElectronics.decompiled.cs:28841-28895)'
    probability: '45%'
  - source: '分区供货商'
    detail: '下层翻新商与上层零件工具商都收全部 11 款机型,供货时不看拾荒客的 300 上限;下层 90% 二手、30% 报废.(据 CyberElectronics.decompiled.cs:89180-89265)'
related:
  - 'ce_duanxiang_m1_phone'
  - 'ce_apple_16_pro'
  - 'ce_phone_mainboard'
notes: '价值 350,占 3×3,稀有度 uncommon;出厂部件等级 8,通用主板来源加成 6%,折叠布局只改摆放位置不改部件种类.(据 CyberElectronics.Content.catalog.json:29-39;CyberElectronics.decompiled.cs:63680-63696、69540-69550、69770-69790)'
---
