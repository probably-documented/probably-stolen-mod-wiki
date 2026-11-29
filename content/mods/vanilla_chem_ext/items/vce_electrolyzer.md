---
item_id: 'vce_electrolyzer'
mod: 'vanilla_chem_ext'
usage:
  - type: 'use'
    text: '双击打开:左边装电池组,原料槽放装着食盐(氯化钠)和水的液体容器,产物 A 放纯氢气罐或纯一氧化氮罐(也可以放液体容器),产物 B 放纯氯气罐或纯氢气罐;每晚运行一次,耗电 24,原料槽空着时由原料栏右上角的开关决定是否从空气制一氧化氮。'
    source: '据 Electrolyzer.cs:36-54,143-168,190-207,232-263,459-465;zh.csv:244'
  - type: 'process'
    text: '电解盐水:每晚最多 240 毫升食盐(随机器性能提高),每 1 毫升食盐消耗 0.3 毫升水,在原料容器里留下 1 毫升碱,同时向 A 产 0.5 毫升氢气、向 B 产 0.5 毫升氯气;质量加成把碱与气体在 ×0.5 到 ×1.5 之间缩放。缺盐、缺水、没电或气罐装满就停机。'
    source: '据 Electrolyzer.cs:38-52,348-352,354-390,452-490'
  - type: 'process'
    text: '产物 A 放液体容器时改走油脂线:每晚最多 240 毫升油脂,每 1 毫升油脂产出 0.8 毫升甲苯(流进 A 的容器)和 0.5 毫升氢气(进 B);原料槽空且开关打开时,每晚从空气产出 375 毫升一氧化氮,同样进 A 的气罐。'
    source: '据 Electrolyzer.cs:48-54,354-413,439-450;zh.csv:244'
sources:
  - source: '卡特尔小贩'
    detail: '小贩摆货时对电解机抽一次,未拥有时 70%、已拥有时 25% 上架,售价 400;卖出的机器附带两个空空气罐和一张说明书。(据 CartelVendor.cs:118-121,200-211;Electrolyzer.cs:492-521)'
    probability: '未拥有 70%,已拥有 25%'
related:
  - 'vce_gas_canister'
  - 'vce_salt_ore'
  - 'vce_chlorine_tablets'
  - 'vce.electrolysis_notes'
  - 'vce_condenser'
notes: '价格 400,占 3×3;MACHINE;每晚 24 电;产物 A 只收纯氢气罐、纯一氧化氮罐或液体容器,产物 B 只收纯氯气罐或纯氢气罐;可装通用模组,性能加快、效率省电、质量增减产物。(据 Electrolyzer.cs:36-54,164-168,205-207)'
---
