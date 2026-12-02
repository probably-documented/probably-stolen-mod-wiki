---
item_id: 'vce_incapacitant_vial'
mod: 'vanilla_chem_ext'
usage:
  - type: 'craft'
    text: '化学制剂成型机的「失能剂」配方: 容器里要有 2000 微升(2 毫升)辣酯作活性成分, 并且必须干燥; 成品纯度落在 60 到 80 之间, 输出后直接是一小瓶失能剂。'
    source: '据 Lantern.cs:66-68,118-127,373'
  - type: 'sell'
    text: '只卖给上层区或治安部的顾客, 雇佣兵也收; 其他顾客一律拒收。成交后按成交价乘纯度再乘 5 冲减最重的罪名, 罪名清零后剩下的点数每 100 点再降 1 点调查进度。'
    source: '据 LanternBuyers.cs:9-38;LanternEvidence.cs:7-68'
  - type: 'limit'
    text: '不挂违禁标记, 可以摆在店里正常出售, 但下层区、革命军和普通顾客不会买; 每卖给执法一方一瓶, 卡特尔那边都会记上一笔。'
    source: '据 LanternBuyers.cs:20-38;CartelRaid.cs:11,50-53'
sources:
  - source: '化学制剂成型机'
    detail: '先做出辣酯: 空心灯在搅拌机里出辣椒素, 再按辣椒素 4 倍体积加酒精、加热到 50°C 以上转成辣酯; 酒精不足 4 倍时会生成物理污染物, 可用滤水器滤掉。蒸发掉酒精后, 把 2 毫升干燥辣酯放进成型机选「失能剂」输出。(据 zh.csv:271-275;Lantern.cs:413-451)'
related:
  - 'vce_chili'
  - 'vce_sep_funnel'
  - 'vce.advanced_chem_guide'
notes: '价格 28, MEDICAL 与 WEAPON 品类, 占地 1x1; 瓶内成分是 2 毫升辣酯; 雾化后能让一整条街的人睁不开眼, 治安部和上层区的私人安保都会采购。(据 Lantern.cs:360-377;zh.csv:209)'
---
