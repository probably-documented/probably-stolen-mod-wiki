---
item_id: 'ms_empty_gene_jar'
mod: 'baishe.metalslug'
usage:
  - type: 'craft'
    text: '基因药剂专用罐: 放 1 个臭鸡蛋、1 只优质烤鸡和 1 个辣椒弹, 再加至少 749 mL 水, 封罐后 2 天变成基因药剂(4 天工期被辣椒弹压到 2 天); 触媒总量必须正好是 1, 辣椒弹本身就顶那份触媒, 再补酵母反而做不成'
    source: '据 MsBrewingService.cs:254-320,333-357; MsBrewingRules.cs:91-94'
  - type: 'process'
    text: '辣椒弹起酿时会退回前台, 不算消耗; 柜台腾不出位置时干脆不起酿; 罐里只认臭鸡蛋、烤鸡和触媒, 吐司、蘑菇以及其他杂物都塞不进去'
    source: '据 MsBrewingContainers.cs:36-59; MsBrewingService.cs:340-350,379-387'
  - type: 'sell'
    text: '空罐算 STORAGE 货, 可卖给相川留美(预算 3000); 起酿后液体倒不出来, 标签器也改不了名字'
    source: '据 MsTradePolicy.cs:200-206; MsBrewingService.cs:71-95,143-163'
sources:
  - source: '菲奥的剧情进货'
    detail: '第 9 天菲奥带着 5 个空瓶和 5 个空罐上门, 之后每天补到各 5 件; 10 件全买下(整批或逐件)就附赠后勤手册（据 MsFioStory.cs:99-101,165-173,178-240,315-343）'
  - source: '菲奥的周五货单'
    detail: '周五固定货单里是 3 个空瓶加 1 个空罐; 要第 9 天以后, 且当天还没接待过菲奥（据 MsFioWeekly.cs:14-25,41-103,105-199）'
  - source: '原版医疗掉落表'
    detail: '登记进 medicalTable, 权重 0.8（据 MsSupply.cs:62-71,170,185-192,194-211）'
related:
  - 'ms_item_061'
  - 'ms_item_073'
  - 'ms_roast_chicken'
  - 'ms_pepper_bomb'
  - 'ms_empty_potion_bottle'
  - 'ms_field_manual'
notes: '价格 12, 占 1×2 格; STORAGE|MS; 出瓶时罐子被替换成基因药剂, 成品价值固定 1500。(据 MsItemCatalog.cs:10,224-227; MsBrewingService.cs:48-69)'
---
