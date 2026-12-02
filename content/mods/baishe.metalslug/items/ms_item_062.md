---
item_id: 'ms_item_062'
mod: 'baishe.metalslug'
usage:
  - type: 'drag-target'
    text: '拖进食人花(ms_man_eater)的内部格: 每晚消耗 1 份生草剂, 产出 2 份鸡饲料; 输出格放不下时会暂停, 这一晚不扣原料'
    source: '据 MsChickenFarm.cs:55-64,76-127'
  - type: 'sell'
    text: '医疗类货品, 获救俘虏、防化士兵、叛军士兵按 MEDICAL 收; 没有治疗脚本, 玩家自己也不能食用'
    source: '据 MsItemCatalog.cs:60; MsTradePolicy.cs:85-86,95-100,118-121'
  - type: 'showcase'
    text: '摆上展示柜, 医疗类货值累计到 145 以上时会以 60% 概率把来访换成医疗线客人, 但买不买还要看各人的收货清单'
    source: '据 MsVisits.cs:512,522,584-622,649-669'
sources:
  - source: '医疗掉落表'
    detail: '与减肥药、医疗箱同池, 注册在 medicalTable, 权重 0.8（据 MsSupply.cs:49-72,165-211）'
  - source: '菲奥的周五货单'
    detail: '第 9 天起每逢周五(天数 %7 为 5)登场, 25 件补给里有生草剂; 远征进行中不会来（据 MsFioWeekly.cs:41-103; MsTradePolicy.cs:54-63）'
    probability: '每周一次'
related:
  - 'ms_man_eater'
  - 'ms_chicken_feed'
  - 'ms_item_059'
  - 'ms_item_060'
  - 'ms_item_061'
notes: '价格 50, 占 2×2 格; MEDICAL; 不带 FOOD, 不能吃; 唯一消耗途径是喂食人花, 一份换两份鸡饲料。(据 MsItemCatalog.cs:60; MsChickenFarm.cs:61-64,103-107)'
---
