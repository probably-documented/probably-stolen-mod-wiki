---
item_id: 'dwk_board'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'drag-target'
    text: '制作台:把材料拖到砧板上,按角色自动落到 0 号杯具槽、1 号搅拌杵槽、2 号配料槽;每槽 6×6 格,槽位已占用或物品角色不符时拒收'
    source: '据 DailyWearKitchen/Crafting.cs:69-115、293-301、346-358 与 Rules.cs:107-122'
  - type: 'inspect'
    text: '双击或查看砧板会换成自制托盘界面:把配料拖进杯子后松手,再按住搅拌杵在杯内来回移动,进度每秒约 +14%,到 100% 点完成制作'
    source: '据 DailyWearKitchen/Bootstrap.cs:612-631、640-650;TrayUI.cs:121、580-594 与 Rules.cs:172-175'
  - type: 'process'
    text: '完成时消耗杯 1 件、配料 1 个与杵里的袜子 1 只,生成成品;桌面放不下成品时不消耗任何材料'
    source: '据 DailyWearKitchen/Crafting.cs:444-472 与 SockMount.cs:137-148'
  - type: 'unload'
    text: '右键砧板可卸载材料;空间不足时取不出的物品会留在板上,提示腾出位置'
    source: '据 DailyWearKitchen/Crafting.cs:412-441 与使用指南原文(Guide.cs:5)'
sources:
  - source: '丝袜大盗供货'
    detail: '丝袜大盗每周六、周日来访(或喝 Latte 叫来)时摆上砧板;玩家手头已经有一块砧板时不再刷出'
    probability: '不按概率,改为持有检查:已有砧板或别的大盗正预留时不上架(据 DailyWearKitchen/Visitors.cs:236-248、528-530)'
related:
  - 'dwk_cup'
  - 'dwk_mug'
  - 'dwk_stick'
  - 'dwk_white'
  - 'dwk_guide'
  - 'dwk_snow'
notes: '数据价 100,占格 3×3。砧板必须可移动(不是他人所有、未上锁)才能入料与卸载;旧存档材料位置对不上时界面会提示右键卸载后重放(据 DailyWearKitchen/Crafting.cs:126-157)。'
---
