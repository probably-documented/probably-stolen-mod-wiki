---
item_id: 'dwk_brown'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'craft'
    text: '[[dwk_porridge]]牛奶燕麦粥的指定搅拌杵:[[dwk_mug]]茶杯装 449ml 以上的水、水质纯度档 0～2,1 号槽放本品,2 号槽放小麦(wheat_fruit 或 be_wheat_fruit)'
    source: '据 DailyWearKitchen/Rules.cs:124-139、BoardState.cs:37-47 与 BrewingInterop.cs:17-23'
  - type: 'form'
    text: '由[[dwk_stick]]普通搅拌杵塞入肉色系袜子(1 号肉短、3 号肉过膝、6 号肉连裤)变成,颜色映射里剩下的袜子都归这一档'
    source: '据 DailyWearKitchen/Rules.cs:141-156 与 SockMount.cs:53-82'
  - type: 'craft'
    text: '也算"任意搅拌杵":[[dwk_icefire]] 加本品可做出[[dwk_firstsnow]],只消耗冰火两仪眼,杵保留并结算一次重伤'
    source: '据 DailyWearKitchen/NewRecipes.cs:22-50、73-133'
  - type: 'process'
    text: '拿它做完燕麦粥后,杵里的袜子被消耗,杵退回成普通[[dwk_stick]]'
    source: '据 DailyWearKitchen/SockMount.cs:137-148 与 Crafting.cs:458-471'
sources:
  - source: '组装'
    detail: '不是独立刷出的物品:只能由普通搅拌杵塞入肉色系袜子得到;丝袜大盗与商人的货单里只有普通搅拌杵'
    probability: '无独立概率,取决于玩家塞的是哪双袜子(据 DailyWearKitchen/Rules.cs:141-156 与 Visitors.cs:517-546)'
related:
  - 'dwk_stick'
  - 'dwk_mug'
  - 'dwk_porridge'
  - 'dw_sock_1'
  - 'dw_sock_3'
  - 'dw_sock_6'
notes: '数据名"棕色搅拌杵(模型)",占格 2×3,数据价 100。颜色映射的默认分支就是棕色,所以除白色系 0/2/5 与黑色系 4/7/8 之外的袜子都变棕杵(据 DailyWearKitchen/Rules.cs:141-156)。'
---
