---
item_id: 'ms_item_059'
mod: 'baishe.metalslug'
usage:
  - type: 'sell'
    text: '纯医疗货品: 获救俘虏、防化士兵阿马迪斯、叛军士兵按 MEDICAL 收, 火星人什么都收但压价; 它没有治疗脚本, 不能当药用'
    source: '据 MsItemCatalog.cs:57; MsTradePolicy.cs:85-86,95-100,118-121,134-143'
  - type: 'showcase'
    text: '摆上展示柜, 医疗类货值累计到 145 以上时, 来访者会以 60% 概率被换成医疗线的客人(获救俘虏、上班族、雪人、防化士兵、相川留美), 但买不买还要看各人的收货清单'
    source: '据 MsVisits.cs:512,522,584-622,649-669'
  - type: 'limit'
    text: '没有任何附加效果: 拖不进医疗箱补耐久(箱子只认绷带与罗非鱼皮), 也不是酿造原料, 唯一用途是卖钱和撑展示柜货值'
    source: '据 MsMedicalService.cs:106-189; MsBrewingRules.cs:17-24'
sources:
  - source: '医疗掉落表'
    detail: '注册进 medicalTable, 权重 0.8（据 MsSupply.cs:49-72,165-211）'
  - source: '菲奥的周五货单'
    detail: '第 9 天起每逢周五(天数 %7 为 5)固定来卖补给, 25 件货单里就有减肥药; 远征进行中不会来（据 MsFioWeekly.cs:41-103; MsTradePolicy.cs:54-63）'
    probability: '每周一次'
related:
  - 'ms_item_060'
  - 'ms_item_062'
  - 'ms_item_061'
  - 'ms_item_056'
notes: '价格 120, 占 2×2 格; MEDICAL; 与医疗箱、三色药剂都不联动, 只是一件能卖钱的医疗货。(据 MsItemCatalog.cs:57)'
---
