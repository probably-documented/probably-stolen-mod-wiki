---
item_id: 'dwk_black'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'craft'
    text: '[[dwk_latte]] Latte 的指定搅拌杵:[[dwk_mug]]茶杯装 449ml 以上的水、水质纯度档 0～2,1 号槽放本品,2 号槽放咖啡豆(本体 coffee_bean)'
    source: '据 DailyWearKitchen/Rules.cs:124-139、BoardState.cs:37-47 与 Crafting.cs:346-358'
  - type: 'form'
    text: '由[[dwk_stick]]普通搅拌杵塞入 4、7、8 号黑色系袜子变成;塞入后不能换色,要换得先卸载袜子'
    source: '据 DailyWearKitchen/Rules.cs:141-156 与 SockMount.cs:53-82'
  - type: 'craft'
    text: '也算"任意搅拌杵":[[dwk_icefire]] 加本品可做出[[dwk_firstsnow]],只消耗冰火两仪眼,杵保留并结算一次重伤'
    source: '据 DailyWearKitchen/NewRecipes.cs:22-50、73-133'
  - type: 'process'
    text: '拿它做完 Latte 后,杵里的袜子被消耗,杵退回成普通[[dwk_stick]]'
    source: '据 DailyWearKitchen/SockMount.cs:137-148 与 Crafting.cs:458-471'
sources:
  - source: '组装'
    detail: '不是独立刷出的物品:只能由普通搅拌杵塞入黑色系袜子(黑过膝、黑连裤、黑短)得到;丝袜大盗与商人的货单里只有普通搅拌杵'
    probability: '无独立概率,取决于玩家塞的是哪双袜子(据 DailyWearKitchen/Rules.cs:141-156 与 Visitors.cs:517-546)'
related:
  - 'dwk_stick'
  - 'dwk_mug'
  - 'dwk_latte'
  - 'dw_sock_4'
  - 'dw_sock_7'
  - 'dw_sock_8'
notes: '数据名"黑色搅拌杵(模型)",占格 2×3,数据价 100。黑色是 4/7/8 号袜子的颜色档,和 Latte 的"任意黑丝"说法一致(据 DailyWearKitchen/Rules.cs:141-156 与 使用说明.txt:38)。'
---
