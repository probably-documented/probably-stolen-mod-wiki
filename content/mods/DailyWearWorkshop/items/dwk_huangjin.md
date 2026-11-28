---
item_id: 'dwk_huangjin'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'craft'
    text: '当作柠檬的替代品拖上砧板的材料槽:塑料杯 + 白色搅拌杵 + 黄金桃即可做出雪花冰城(效果是本次交易不增加罪证);合成完成时消耗 1 份黄金桃'
    source: '据 DailyWearKitchen/Rules.cs:124-128、DailyWearKitchen/BrewingInterop.cs:8-15、DailyWearKitchen/Crafting.cs:445-461'
  - type: 'food'
    text: '直接食用;FOOD 类食物,食物值 144,成熟度与基因按工厂默认规则结算'
    source: '据 DailyWearKitchen/Plants.cs:110-111、183-185'
sources:
  - source: '水培种植(据 DailyWearKitchen/Plants.cs:150-161、209-224)'
    detail: '用黄金桃种子在水培箱里种下,成熟收获时产出黄金桃,并按健康度返还一批黄金桃种子;果实不是赃物,可以直接留在自己手里'
    probability: '每次收获至少 1 个果实,种子数量由健康度与随机数决定(据 DailyWearKitchen/Plants.cs:221-224、PlantTeaRules.SeedCount)'
  - source: '夜间店铺买种子(据 DailyWearKitchen/QiluoShop.cs:173-177)'
    detail: '黄金桃本身没有商人直接出售,只能自己种;种子由夜间店铺沈绮罗开店时摆出,每次随机 5 份'
    probability: '每次开店从回甘果、养生果、烈焰角、黄金桃四种种子里各抽一次,抽 5 次且可重复'
related:
  - 'dwk_huangjin_seed'
  - 'dwk_lieyan'
  - 'dwk_lieyan_seed'
  - 'dwk_snow'
  - 'dwk_cup'
  - 'dwk_white'
notes: '黄金桃种子自带「酸成分生产」特性,收获的果实里会带酸成分(据 DailyWearKitchen/Plants.cs:135-142、156-159);作为柠檬的替代身份由 IsLemonId 判定,原版柠檬与酿酒扩展的柠檬同样算数(据 DailyWearKitchen/BrewingInterop.cs:8-15)。'
---
