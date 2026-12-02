---
item_id: 'dwk_stick'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'drag-target'
    text: '砧板的搅拌工具:拖到砧板上会落到 1 号搅拌杵槽;空的普通杵不满足任何配方,要做饮品得先换上对应颜色'
    source: '据 DailyWearKitchen/Rules.cs:107-139 与 Crafting.cs:293-301、346-358'
  - type: 'equip'
    text: '把任意丝袜拖进搅拌杵,杵会按袜子颜色变成白、黑或棕三种形态;一根杵只能塞一只袜子,塞过之后不能换色'
    source: '据 DailyWearKitchen/SockMount.cs:53-82 与 Rules.cs:141-156'
  - type: 'unload'
    text: '查看搅拌杵会打开袜子槽界面,右键菜单里多一个"卸载袜子";容器和桌面都放不下袜子时,袜子留在杵上'
    source: '据 DailyWearKitchen/SockMount.cs:84-109 与 Bootstrap.cs:585-589'
  - type: 'craft'
    text: '算"任意搅拌杵":[[dwk_icefire]] 加本品可做出[[dwk_firstsnow]],只消耗冰火两仪眼,杵保留,另外结算一次重伤'
    source: '据 DailyWearKitchen/NewRecipes.cs:22-50、73-133 与 Guide.cs:5'
  - type: 'process'
    text: '用杵做完一杯饮品后,杵里的袜子被消耗,杵退回成这把普通搅拌杵'
    source: '据 DailyWearKitchen/SockMount.cs:137-148 与 Crafting.cs:458-471'
sources:
  - source: '丝袜大盗供货'
    detail: '丝袜大盗每周六、周日来访(或喝 Latte 叫来)时摆上搅拌杵;玩家手头已经有一根杵时不再刷出'
    probability: '不按概率,改为持有检查:已有搅拌杵或别的大盗正预留时不上架(据 DailyWearKitchen/Visitors.cs:236-248、517-522)'
related:
  - 'dwk_white'
  - 'dwk_black'
  - 'dwk_brown'
  - 'dwk_board'
  - 'dwk_icefire'
  - 'dwk_firstsnow'
notes: '数据里的名字是"搅拌杵(模型)",占格 2×3,数据价 100。三种颜色形态[[dwk_white]]、[[dwk_black]]、[[dwk_brown]]都是本品塞袜后的样子,不在货单里。'
---
