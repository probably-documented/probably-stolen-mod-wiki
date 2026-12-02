---
item_id: 'dwk_cup'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'container'
    text: '容量 750ml 的液体容器:可以装水或别的液体,装着液体时沿用液体的品类,完全倒空后恢复日用品;装、倒都会刷新贴图与液面'
    source: '据 DailyWearKitchen/Catalog.cs:73、135-150 与使用指南原文(Guide.cs:5)'
  - type: 'craft'
    text: '砧板的杯具:拖到砧板上会落到 0 号杯具槽;[[dwk_white]] 白色搅拌杵加柠檬(或[[dwk_huangjin]]黄金桃)就是[[dwk_snow]]雪花冰城,要求水位 749ml 以上、水质纯度档 0～2'
    source: '据 DailyWearKitchen/Rules.cs:107-139、BoardState.cs:37-47 与 Crafting.cs:346-358'
  - type: 'process'
    text: '摆好材料后打开托盘界面,把配料拖进杯子里、按住搅拌杵在杯内来回移动,进度到 100% 点完成制作;成功时杯子整件被消耗'
    source: '据 DailyWearKitchen/Crafting.cs:444-472 与 TrayUI.cs:580-594'
sources:
  - source: '丝袜大盗供货'
    detail: '丝袜大盗每周六、周日来访(或喝 Latte 叫来),每次到访固定摆出两个塑料杯和两个茶杯,工具与杯子优先上架'
    probability: '每次到访塑料杯 2 件、茶杯 2 件;桌面或柜台放不下时按顺序减少(据 DailyWearKitchen/Visitors.cs:532、537-546)'
related:
  - 'dwk_mug'
  - 'dwk_board'
  - 'dwk_white'
  - 'dwk_snow'
  - 'dwk_huangjin'
notes: '容量 750ml,数据价 10。水不到 749ml 或水质档位太差时,砧板的搅拌进度不会上涨,做不出雪花冰城(据 DailyWearKitchen/BoardState.cs:37-47)。'
---
