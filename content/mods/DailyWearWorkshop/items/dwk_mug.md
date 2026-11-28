---
item_id: 'dwk_mug'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'container'
    text: '容量 450ml 的液体容器:可以装水或别的液体,装着液体时沿用液体的品类,完全倒空后恢复日用品;装、倒都会刷新贴图与液面'
    source: '据 DailyWearKitchen/Catalog.cs:74、135-150 与使用指南原文(Guide.cs:5)'
  - type: 'craft'
    text: '砧板的杯具:拖到砧板上会落到 0 号杯具槽;[[dwk_black]] 黑色搅拌杵加咖啡豆(本体 coffee_bean)就做出[[dwk_latte]] Latte,要求水位 449ml 以上、水质纯度档 0～2'
    source: '据 DailyWearKitchen/Rules.cs:107-139、BoardState.cs:37-47 与 Crafting.cs:346-358'
  - type: 'craft'
    text: '同一个茶杯配[[dwk_brown]]棕色搅拌杵加小麦(wheat_fruit 或 be_wheat_fruit)则做出[[dwk_porridge]]牛奶燕麦粥,水位同样要 449ml 以上'
    source: '据 DailyWearKitchen/Rules.cs:124-139 与 BrewingInterop.cs:17-23'
  - type: 'process'
    text: '摆好材料后打开托盘界面,把配料拖进杯子里、按住搅拌杵在杯内来回移动,进度到 100% 点完成制作;成功时杯子整件被消耗'
    source: '据 DailyWearKitchen/Crafting.cs:444-472 与 TrayUI.cs:580-594'
sources:
  - source: '丝袜大盗供货'
    detail: '丝袜大盗每周六、周日来访(或喝 Latte 叫来),每次到访固定摆出两个塑料杯和两个茶杯,工具与杯子优先上架'
    probability: '每次到访茶杯 2 件、塑料杯 2 件;桌面或柜台放不下时按顺序减少(据 DailyWearKitchen/Visitors.cs:532、537-546)'
related:
  - 'dwk_cup'
  - 'dwk_board'
  - 'dwk_black'
  - 'dwk_brown'
  - 'dwk_latte'
  - 'dwk_porridge'
notes: '容量 450ml,数据价 5。茶杯只做燕麦粥与 Latte,做雪花冰城要换塑料杯;水位不到 449ml 时进度不涨(据 DailyWearKitchen/Rules.cs:124-139)。'
---
