---
item_id: 'ms_empty_potion_bottle'
mod: 'baishe.metalslug'
usage:
  - type: 'craft'
    text: '至少 749 mL 水 + 正好 2 份材料(吐司或蘑菇, 同一种放 2 个也算), 可再加 1 份酵母或辣椒弹; 封瓶工期固定写 4 天, 辣椒弹按触媒强度缩短(强度 2, 得 2 天), 酵母类只提高原版发酵速度参数, 实际快多少待补充; 双吐司且有一份品质 2、总分 ≥4 出黄色药剂(140), 双蘑菇且有一份品质 0、总分 ≤-2 出蓝色药剂(70), 其余出红色药剂(100)'
    source: '据 MsBrewingService.cs:254-320,333-357; MsBrewingRules.cs:26-51,63-80'
  - type: 'process'
    text: '总分是两份材料分相加再加水质分, 有毒蘑菇按品质减 2; 有触媒(酵母或辣椒弹)时再 +1; 放 3 份或混进别的物品会被拦下并提示材料或水质不符合配方; 水不到 749 mL 时这套配方不接管, 瓶子照原版酿造流程走'
    source: '据 MsBrewingService.cs:24-34,280-319; MsBrewingRules.cs:26-33'
  - type: 'sell'
    text: '空瓶当 STORAGE 货卖给相川留美; 也能当普通酒瓶装液体, 但起酿后禁止转移液体, 标签器也锁住; 闲置时描述会变成瓶中的液体正在缓缓冒泡'
    source: '据 MsTradePolicy.cs:200-206; MsBrewingService.cs:71-95,143-163,474-486'
sources:
  - source: '菲奥的剧情进货'
    detail: '第 9 天菲奥带 5 个空瓶和 5 个空罐上门, 每天补到各 5 件; 10 件全买下就附赠后勤手册（据 MsFioStory.cs:99-101,165-173,178-240,315-343）'
  - source: '菲奥的周五货单'
    detail: '周五固定货单里是 3 个空瓶加 1 个空罐; 要第 9 天以后, 且当天还没接待过菲奥（据 MsFioWeekly.cs:14-25,41-103,105-199）'
  - source: '原版医疗掉落表'
    detail: '登记进 medicalTable, 权重 0.8（据 MsSupply.cs:62-71,170,185-192,194-211）'
related:
  - 'ms_item_056'
  - 'ms_item_057'
  - 'ms_item_058'
  - 'ms_item_065'
  - 'ms_item_076'
  - 'ms_empty_gene_jar'
notes: '价格 12, 占 1×2 格; STORAGE|MS; 三色药剂成品不进掉落表, 只能在瓶里酿出; 瓶内三色药剂可放酒架陈化, 蓝色每日 +5、红色 +4、黄色 +1。(据 MsItemCatalog.cs:9,224-227; MsSupply.cs:185-192; MsPotionAging.cs:49-59)'
---
