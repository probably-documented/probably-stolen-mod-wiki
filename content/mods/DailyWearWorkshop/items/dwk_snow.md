---
item_id: 'dwk_snow'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'craft'
    text: '砧板配方成品:[[dwk_cup]]塑料杯装 749ml 以上的水、水质纯度档 0～2,配[[dwk_white]]白色搅拌杵与柠檬(或[[dwk_huangjin]]黄金桃),打开托盘把配料拖进杯子、搅到 100% 点完成'
    source: '据 DailyWearKitchen/Rules.cs:124-139、BoardState.cs:37-47 与 Crafting.cs:444-472'
  - type: 'activate'
    text: '点使用(饮用):当前这笔交易不增加罪证;需要有顾客在场且交易未结束,否则不生效也不消耗'
    source: '据 DailyWearKitchen/Effects.cs:50-92 与 Rules.cs:60-76'
  - type: 'consume'
    text: '每次使用消耗 1 件,播倒水音效;这件物品的默认激活音效被清空,不会叠一层开瓶声'
    source: '据 DailyWearKitchen/Catalog.cs:164-180 与 Effects.cs:87-92'
sources:
  - source: '砧板制作'
    detail: '唯一来源是自己做:塑料杯、白色搅拌杵、柠檬或黄金桃三样齐了才成立,成品不会出现在任何商人的货单里'
  - source: '丝袜大盗与夜间店铺'
    detail: '丝袜大盗与沈绮罗的夜间店铺只卖工具、杯子、文书与原料,不卖雪花冰城;配方里的柠檬、咖啡豆一类原料才从货单来'
    probability: '无固定概率,取决于货单与玩家自己的材料(据 DailyWearKitchen/Visitors.cs:517-546 与 QiluoShop.cs:177-190)'
related:
  - 'dwk_cup'
  - 'dwk_white'
  - 'dwk_huangjin'
  - 'dwk_porridge'
  - 'dwk_latte'
notes: 'FOOD 品类,占格 2×3,数据价 666。效果就是描述里的"本次交易不增加罪证",只对当前顾客有效;成品会消耗杯子、配料 1 个与杵里的袜子 1 只(据 DailyWearKitchen/Catalog.cs:82、Effects.cs:87-92 与 Crafting.cs:458-461)。'
---
