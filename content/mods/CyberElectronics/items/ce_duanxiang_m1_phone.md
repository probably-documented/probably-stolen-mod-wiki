---
item_id: 'ce_duanxiang_m1_phone'
mod: 'CyberElectronics'
usage:
  - type: 'use'
    text: '上台后先用吸盘取壳,再拆电池、主板、充电小板、排线、屏幕、芯片、摄像头和外壳八类;M1 用非全身屏外壳,主板按通用主板记来源,来源加成 2%.'
    source: '据 CyberElectronics.decompiled.cs:72304-72330、69770-69790;CyberElectronics/Catalog.cs:92-108'
  - type: 'sell'
    text: '回收报价取当前价值、50×数量、组件估值减故障扣款三者最高;二手 -50、锁定 -50、膜屏 -30、报废 -100,最低按 50 结算.'
    source: '据 FeatureRules.cs:59-79'
  - type: 'story'
    text: '希娅首访必送一台:基础灰组件、各活动部件完好度 21、屏幕完好且已检测,适合当第一次拆装修的练习机.'
    source: '据 CyberElectronics.Npcs.decompiled.cs:16654-16676、16830-16870;CyberElectronics.decompiled.cs:73837-73870'
sources:
  - source: '希娅首访'
    detail: '首次到访对话结束时交付,记录写进 ce.phone.cc_story.v1;这台返修机就是断巷 M1,活动部件完好度 21.(据 CyberElectronics.Npcs.decompiled.cs:16654-16676、16830-16870)'
    probability: '首访必定'
  - source: '拾荒客'
    detail: '原版拾荒客供货后有 35% 概率追加 1 到 2 件电子产品;M1 价值 150,没超过非赃物 300 上限,会被抽到.(据 CyberElectronics.decompiled.cs:28841-28895)'
    probability: '35%'
  - source: '分区供货商'
    detail: '下层翻新商与上层零件工具商都收全部 11 款机型;下层 90% 二手、30% 报废,性能取两次 35 到 85 中较低的一次.(据 CyberElectronics.decompiled.cs:89180-89265)'
related:
  - 'ce_suction_cup'
  - 'ce_repair_kit_t1'
  - 'ce_apple_16_pro'
  - 'ce_foldlight_dual_phone'
notes: '价值 150,占 2×3,稀有度 common;出厂部件等级 1,主板来源加成 2%,是希娅考核线的入门机型.(据 CyberElectronics.Content.catalog.json:3-12;CyberElectronics.decompiled.cs:63680-63696、69770-69790)'
---
