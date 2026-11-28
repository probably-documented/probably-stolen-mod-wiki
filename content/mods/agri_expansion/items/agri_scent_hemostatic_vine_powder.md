---
item_id: 'agri_scent_hemostatic_vine_powder'
mod: agri_expansion
title: ''
usage:
  - type: 'perfume'
    text: '调香机里的 A 位(粉末)。两份粉末同排是 AA 无反应,取合并后的较高等级;夹在中间时第二步的反应类型仍看原始第 2、3 份形态,换位置可能改结果'
    source: '据 AgriPerfumeRules.cs:107-127;AgriPerfumeItems.cs:107;AgriPerfumeManualText.cs:48'
  - type: 'perfume'
    text: '香气是青草 3、辛辣 1。青草 3 已是单味上限,整套 48 种原料没有超过 3 的等级;与精华同排是 AC 衬托,最弱减 1、最强加 1'
    source: '据 AgriPerfumeCatalog.cs:21,7-57;AgriPerfumeRules.cs:161-177'
  - type: 'perfume'
    text: '验收单里要青草与辛辣的有觅梦(花朵2/辛辣3/烟熏3)和荒行(青草3/木质3/烟熏2);本件青草够浓,辛辣只有 1,辛辣那一味要另外补'
    source: '据 AgriPerfumeRules.cs:47,51'
  - type: 'stack'
    text: '干燥机没有精加工,同批粉末可以叠;精加工是润化机与萃取机才有的开关,所以这份粉末永远是普通档案'
    source: '据 AgriPerfumeItems.cs:79;AgriPerfumeProcessor.cs:40-50,164-173'
sources:
  - source: '干燥机压制'
    detail: '止血藤投进干燥机,普通株记 10 点进度,小/大/巨大记 5/20/30,凑满 100 出一份,不耗电;余量留到下次接着凑（据 AgriPerfumeMachines.cs:224,226;AgriPerfumeProcessor.cs:260,299;AgriPerfumeRules.cs:102-105）'
related:
  - 'hemostatic_vine'
  - 'hemostatic_vine_s'
  - 'hemostatic_vine_l'
  - 'hemostatic_vine_xl'
  - 'agri_scent_hemostatic_vine_paste'
  - 'agri_scent_hemostatic_vine_essence'
  - 'agri_scent_dryer'
notes: '价格 30,占 2×2 格,品类材料(据 AgriPerfumeItems.cs:74-77)。止血藤是三态齐全的三种作物之一,粉末、油膏、精华都能做,同一种作物里它的青草最冲(据 AgriPerfumeCatalog.cs:21-23)。'
---
