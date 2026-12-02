---
item_id: 'ms_item_060'
mod: 'baishe.metalslug'
usage:
  - type: 'use'
    text: '背包或前台选中后点使用: 把 1 点夜间拾荒伤势压回去, 同时把出血状态稳住, 扣 1 点耐久; 没有伤势或耐久见底时按钮不可用'
    source: '据 MsMedicalService.cs:79-104; MsActivationService.cs:5-13,24-53'
  - type: 'drag-target'
    text: '把绷带拖上去补耐久: 普通绷带 +1, 止血绷带与外用药膏 +2; 罗非鱼移植皮在上限不足 10 时先扩容 1 点再补 1 点, 满 10 后只按 1 点补'
    source: '据 MsMedicalService.cs:106-189,204-234'
  - type: 'sell'
    text: '医疗类货品: 菲奥的周五货单会卖, 叛军士兵的货单里也有; 自己不用时可以按 100 的估值转手'
    source: '据 MsItemCatalog.cs:58; MsTradePolicy.cs:54-63,85'
sources:
  - source: '医疗掉落表'
    detail: '注册在 medicalTable, 权重 0.8, 不分稀有度（据 MsSupply.cs:49-72,165-211）'
  - source: '菲奥的周五货单'
    detail: '第 9 天起每逢周五(天数 %7 为 5)登场, 25 件补给里有医疗箱（据 MsFioWeekly.cs:41-103; MsTradePolicy.cs:54-63）'
  - source: '远征战利品'
    detail: '1—3 级远征的货单里就有医疗箱, 4 级及以上换成军用/载具那组后就没有了; 稀有档也不会出（据 MsExpedition.cs:336-346）'
related:
  - 'ms_item_059'
  - 'ms_item_062'
  - 'ms_item_061'
  - 'ms_field_manual'
notes: '价格 100, 占 2×2 格; MEDICAL|TOOL; 初始 3 点耐久, 用完不会消失, 可以继续补; 靠罗非鱼移植皮最多扩到 10 点。(据 MsItemCatalog.cs:58; MsMedical.cs:5-10; MsMedicalService.cs:221-247)'
---
