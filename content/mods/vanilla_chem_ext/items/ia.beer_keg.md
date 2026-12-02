---
item_id: 'ia.beer_keg'
mod: 'vanilla_chem_ext'
usage:
  - type: 'craft'
    text: '化学制剂成型机配方「桶装啤酒」:容器里要有 2000 毫升液体且必须含酒精,不要求干燥;输出整桶时成型机不会像其它化学品那样混进杂质。'
    source: '据 Beer.cs:461-475;BeerNoFinisherImpurityPatch.cs:4-9'
  - type: 'use'
    text: '双击倒出一份:桶温在 2-8°C 且剩余至少 500 毫升时倒出 500 毫升扎啤,否则倒出约 333 毫升罐装啤酒;2 升正好 6 罐或 4 杯,剩不到 333 毫升时倒最后一份并销毁空桶。'
    source: '据 Beer.cs:346-379,12-16,50-52'
  - type: 'limit'
    text: '桶自带温度:默认 25°C,不在通电冰箱里时每秒向 25°C 回温 0.2°C;只有放进冰箱冷藏区才会被降温,冷冻区不会给它降温。'
    source: '据 Beer.cs:32-38,267-326;BeerFridgePatch.cs:4-27'
  - type: 'sell'
    text: '售价随剩余量折算:150 × 剩余微升 / 2000000,最低 1;品质三档再修正 -100%/0/+40%。'
    source: '据 Beer.cs:337-344;BeerQuality.cs:14-16'
sources:
  - source: '化学制剂成型机'
    detail: '唯一来源:2000 毫升含酒精液体进成型机选「桶装啤酒」配方,输出整桶;倒出后剩余量记在 IA_BEER_REMAINING_INT 标签里(据 Beer.cs:461-475,337-344)'
related:
  - 'ia.beer_can'
  - 'ia.draft_beer'
  - 'ia.beer_notes'
  - 'ia.beer_quality_notes'
notes: '基础价 150,占 4×4 格,容量标签 2000000(2 升);品质取酒精、活酵母、残糖、蛋白质、杂质五项里最差的一项,甲醇超过总量 0.1% 直接判不能喝并打上危害标记。(据 Beer.cs:12,99;BeerGrade.cs:44-52,67-82)'
---
