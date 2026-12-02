---
item_id: 'dwk_drink_guide'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'read'
    text: '双击打开:弹出"饮品制作指南"文书界面,正文讲回甘果和养生果可以泡茶,至少 1 回甘果加 1 养生果,还可以加丝袜'
    source: '据 DailyWearKitchen/Bootstrap.cs:113、593-618 与 DrinkGuide.cs:7-9'
  - type: 'read'
    text: '正文还建议放 2 个养生果:多的无效,少了没分;泡茶用的是[[dwk_yangsheng_cup]]泡茶杯,装入果实与水后浸泡一晚'
    source: '据 DailyWearKitchen/DrinkGuide.cs:9 与 Tea.cs:40、208-215'
  - type: 'read'
    text: '这本书只讲泡茶,不是砧板配方;砧板那套配方在[[dwk_guide]]里'
    source: '据 DailyWearKitchen/DrinkGuide.cs:9、Guide.cs:5 与 使用说明.txt:57'
sources:
  - source: '夜间店铺'
    detail: '沈绮罗的夜间店铺每次开店固定摆出 1 本饮品制作指南,不需要概率'
    probability: '每次开店 1 本(据 DailyWearKitchen/QiluoShop.cs:184)'
related:
  - 'dwk_guide'
  - 'dwk_yangsheng_cup'
  - 'dwk_huigan_large'
  - 'dwk_yangsheng'
notes: 'v1.1.1 新增的文书(据 使用说明.txt:57)。DOCUMENT 品类,占格 1×1,数据价 1;贴图借用原版 tutorial_page,和[[dwk_guide]]同一张图(据 DailyWearKitchen/Catalog.cs:77、218-221)。'
---
