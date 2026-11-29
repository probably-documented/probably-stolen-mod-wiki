---
item_id: 'vce_dynamite'
mod: 'vanilla_chem_ext'
usage:
  - type: 'craft'
    text: '在化学制剂成型机里选「一捆炸药」,原料容器里要有 250 毫升干燥的三硝基甲苯(TNT);水没蒸干就出不来,成型后是三根一捆、引信露在外面的成品。'
    source: '据 Dynamite.cs:9,15-28,50-66;zh.csv:455'
  - type: 'sell'
    text: '卖给下层区或革命军的顾客会按天累计销量:同一天卖出第 2 捆时,次日会排入一场会抬价的原版随机事件;卖给其它阵营不计数。'
    source: '据 ExplosivesUnrest.cs:9-50;ExplosivesUnrestSalePatch.cs:9-14'
  - type: 'limit'
    text: '带 WEAPON/MUNITION 与违禁等级 3,是一件成品弹药而不是可开火的武器:本 mod 没有给它写使用脚本,只能当商品卖给敢收的人。'
    source: '据 Dynamite.cs:13,59-62'
sources:
  - source: '化学制剂成型机'
    detail: '250 毫升干燥 TNT 压成一捆,是本 mod 里 TNT 的最终产物之一;其它 TNT 用途是复装穿甲弹。(据 Dynamite.cs:9,15-28,63;ReloadingPress.cs:303,388)'
related:
  - 'vce_nitrocellulose_l'
  - 'vce_nitrocellulose'
  - 'vce_reloading_press'
  - 'vce.advanced_chem_guide'
notes: '价格 315,占 3×2;WEAPON/MUNITION;违禁等级 3;不是液体容器,成型配方要求干燥 TNT 250 毫升。(据 Dynamite.cs:9-13,58-66)'
---
