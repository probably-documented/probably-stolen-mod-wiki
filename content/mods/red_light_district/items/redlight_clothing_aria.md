---
item_id: 'redlight_clothing_aria'
mod: red_light_district
title: ''
usage:
  - type: 'drag-target'
    text: '拖到已拥有的人才身上穿上，立绘同步换装；每个人才同时只能穿一件，已有服装时会提示先在状态面板脱下，本次穿戴不会消耗衣物'
    source: '据 TalentTarget.cs:1936-1941、TalentEquipment.cs:343-366'
  - type: 'equip-bonus'
    text: '穿上后颜值 +20、身材 +10，直接加在人才属性上，脱下时按同样数值扣回'
    source: '据 TalentEquipment.cs:73、1004-1038'
  - type: 'process'
    text: '双击人才打开状态面板可点「脱下」放回背包并保留耐久；人才处于[已指名]或是贩子待售存货时不能脱。被指名一晚耐久 -1，降到 0 时衣物穿破销毁'
    source: '据 TalentPanel.cs:325-345、TalentEquipment.cs:427-501、PatronSystem.cs:2745-2755'
sources:
  - source: '缝纫机产出'
    detail: '[[redlight_sewing]]里安置一名非已指名的已购人才后每晚推进 1 格（带[裁缝]特性 +2），满 3 格从 9 套服装与 4 件配饰中随机产出一件'
    probability: '本件 1/13（9 套服装＋4 件配饰等概率，据 SewingMachine.cs:1156-1159）'
related:
  - 'redlight_sewing'
  - 'redlight_clothing_bride'
  - 'redlight_clothing_fairy'
  - 'redlight_clothing_ripple'
notes: '耐久上限 10；二手转售价按「基础价 × 剩余耐久／10」折算（据 TalentEquipment.cs:659-682）。源码里没有找到商店购买途径，主要靠缝纫机产出。'
---
