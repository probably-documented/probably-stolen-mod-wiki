---
item_id: 'dwk_guide'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'read'
    text: '双击打开:弹出"使用指南"文书界面,正文是砧板的操作步骤与配方清单'
    source: '据 DailyWearKitchen/Bootstrap.cs:113、593-618 与 Guide.cs:5'
  - type: 'read'
    text: '内容要点:先备料再入料,进砧板把配料拖进容器,用搅拌杵搅到 100% 点完成;杵会自动退回,空间不足时留在砧板里可右键卸载;并列出 Latte、燕麦粥、雪花冰城与切辣椒、冰火两仪眼、初雪、碳酸代乳的配方'
    source: '据 DailyWearKitchen/Guide.cs:5'
sources:
  - source: '丝袜大盗供货'
    detail: '丝袜大盗每周六、周日来访(或喝 Latte 叫来)时摆上使用指南;玩家手头已经有一本时不再刷出'
    probability: '不按概率,改为持有检查:已有使用指南或别的大盗正预留时不上架(据 DailyWearKitchen/Visitors.cs:236-248、524-526)'
related:
  - 'dwk_board'
  - 'dwk_drink_guide'
  - 'dwk_cup'
  - 'dwk_mug'
  - 'dwk_stick'
notes: 'DOCUMENT 品类,占格 1×1,数据价 1;贴图借用原版 tutorial_page,和[[dwk_drink_guide]]同一张图,只靠物品 ID 区分(据 DailyWearKitchen/Catalog.cs:76、196-200、218-221)。'
---
