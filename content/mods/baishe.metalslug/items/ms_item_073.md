---
item_id: 'ms_item_073'
mod: 'baishe.metalslug'
usage:
  - type: 'craft'
    text: '基因药剂的指定蛋: 玻璃罐里放 1 个臭鸡蛋、1 只优质烤鸡、1 个辣椒弹, 再加至少 749 mL 水和正好 1 份触媒; 封罐后 2 天出基因药剂 ms_item_061, 换成普通烤鸡或再补酵母都做不成'
    source: '据 MsBrewingService.cs:254-320, 352-356 与 MsBrewingRules.cs:91-94'
  - type: 'eat'
    text: '实在没别的也能当 FOOD 吃: 一份 80 热量, 和一根白萝卜同价位的救急口粮'
    source: '据 MsItemCatalog.cs:71 与 MsFoodNutritionRules.cs:22'
  - type: 'drag-target'
    text: '不能当鸡饲料: 放一窝臭鸡蛋进去, 鸡结算口粮时会临时屏蔽鸡蛋、臭鸡蛋和辣椒弹的热量, 鸡照饿不误'
    source: '据 MsChicken.cs:518-566; MsChickenRules.cs:118-124'
  - type: 'limit'
    text: '不进小卖部也不进随机掉落: 每天结算与读档时会把它从小卖部货单里剔掉, 掉落类又是 crafted, 所以柜台上永远刷不出臭鸡蛋'
    source: '据 MsSupply.cs:28-47, 160-164, 165-183'
sources:
  - source: '鸟窝里孵坏的蛋'
    detail: '把鸡蛋放进鸟窝过夜, 每颗蛋只掷一次腐坏判定, 命中就整颗换成臭鸡蛋, 没命中才孵出鸡仔; 判定结果写死在蛋上, 换窝也不会重掷 (据 MsChicken.cs:657-677 与 MsChickenRules.cs:60-67)'
    probability: '35%'
related:
  - 'ms_item_081'
  - 'ms_bird_nest'
  - 'ms_item_061'
  - 'ms_empty_gene_jar'
  - 'ms_roast_chicken'
  - 'ms_pepper_bomb'
notes: '1×1 格, 价格 10, 热量 80; 分类 FOOD|MS, 掉落类 crafted; 打开 ALLOWED_IN_CAGE_TAG, 所以能放进鸟窝, 但热量在喂鸡时被屏蔽 (据 MsItemCatalog.cs:71; MsFoodNutritionRules.cs:22; MsChicken.cs:250-254, 518-566)。'
---
