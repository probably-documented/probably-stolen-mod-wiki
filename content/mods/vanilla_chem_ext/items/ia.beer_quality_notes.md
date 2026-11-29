---
item_id: 'ia.beer_quality_notes'
mod: 'vanilla_chem_ext'
usage:
  - type: 'learn'
    text: '一张三档品质对照表:酒精 5-8% 上等、8-12% 普通、其余不能喝;活酵母 0.1-1% 上等、1-2% 普通(不足 0.1% 也算普通)、2% 以上不能喝;糖 4% 以内上等、4-8% 普通、8% 以上不能喝;蛋白质 1% 以内上等、1-2% 普通、2% 以上不能喝;杂质 1% 以内上等、1-2% 普通、2% 以上不能喝;甲醇 0.1% 以上直接不能喝。'
    source: '据 zh.csv:154-163(beer_table_*);BeerGrade.cs:67-82'
  - type: 'limit'
    text: '除杂质外,各指标占比都按占整桶计算;整桶品质取最差的一项。杂质按「水 + 杂质」为分母,水、酒精、酵母、糖、蛋白质以外都算杂质,所以水质差就压不到上等。'
    source: '据 zh.csv:161-163;BeerGrade.cs:32-42,74-81'
  - type: 'craft'
    text: '配套的成型条件是 2000 毫升含酒精液体进成型机选「桶装啤酒」,成型不混杂质;桶装倒出来再按温度分成罐装啤酒或扎啤。'
    source: '据 Beer.cs:461-475;BeerNoFinisherImpurityPatch.cs:4-9;Beer.cs:346-379'
sources:
  - source: '进阶化学手册'
    detail: '手册正文收录同一张品质表,共用 beer_table_* 键;手册价 200,化学家开局自带一本,没有手册时卡特尔小贩每次来店都先摆一本(据 GuideBook.cs:443-447,2266-2302;DreamToxinMod.cs:176;CartelVendor.cs:112-113)'
  - source: '展示台 / 调试'
    detail: '独立笔记物品只在展示台和调试入口出现,正常玩法不流通(据 ShowcaseKit.cs:408-421)'
related:
  - 'ia.beer_keg'
  - 'ia.beer_notes'
  - 'ia.beer_can'
  - 'ia.draft_beer'
notes: '价格 400,DOCUMENT 品类,克隆原版 handnote;三档对应的价格修正是 -100%/0/+40%,表里注明的「活酵母不足 0.1% 也算普通」和「杂质按水 + 杂质算」都与代码一致。(据 HandNote.cs:15,36-38;BeerQuality.cs:14-16;BeerGrade.cs:32-42,77-81)'
---
