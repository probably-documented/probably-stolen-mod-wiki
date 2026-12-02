---
item_id: 'agri_scent_wagua_paste'
mod: agri_expansion
title: ''
usage:
  - type: 'perfume'
    text: '调香机里的 B 位(油膏)。与另一份油膏同排是 BB 叠加,共有香气相加;与粉末同排是 AB 中和,取差值。蜜甜 3 已经是单味上限,想再浓只能靠叠加或精加工'
    source: '据 AgriPerfumeRules.cs:107-127;AgriPerfumeCatalog.cs:24,7-57;AgriPerfumeItems.cs:107'
  - type: 'perfume'
    text: '香气是果实 1、蜜甜 3,与精华同排是 BC 融合:对方带木质时先触发第 4 组(果实＋木质→花朵),轮不到第 5 组(蜜甜＋木质→烟熏);想把蜜甜换成烟熏,得让果实先消失'
    source: '据 AgriPerfumeRules.cs:65-73'
  - type: 'scent-refine'
    text: '润化机精加工每份花 10 mL 碱液,把果实或蜜甜升一级或降一级;把果实降到 0 只留蜜甜 3,后续与精华融合时就不会先被第 4 组截走'
    source: '据 AgriPerfumeProcessor.cs:260,304-315;AgriPerfumeRules.cs:242-265'
  - type: 'perfume'
    text: '验收单里要果实与蜜甜的有甜果(果实3/蜜甜2)、晨市(青草3/果实2/蜜甜3)、醉乡(蜜甜5/木质3/烟熏3);本件的蜜甜够 3,果实只有 1,果实那一味要另补'
    source: '据 AgriPerfumeRules.cs:38,44,50'
sources:
  - source: '润化机压制'
    detail: '倭瓜投进润化机,普通株记 10 点进度,小/大/巨大记 5/20/30,凑满 100 出一份,不耗电;同品种不同规格可以混着凑（据 AgriPerfumeMachines.cs:226;AgriPerfumeProcessor.cs:260,299;AgriPerfumeRules.cs:102-105）'
related:
  - 'wagua'
  - 'wagua_s'
  - 'wagua_l'
  - 'wagua_xl'
  - 'agri_scent_wagua_essence'
  - 'agri_scent_softener'
notes: '价格 30,占 2×2 格,品类材料(据 AgriPerfumeItems.cs:74-77)。倭瓜原本是喂牲畜的饲料作物,喂食能提成长速度,压成香料前先分好用途(据数据)。倭瓜只有油膏与精华两态(据 AgriPerfumeCatalog.cs:24-25)。'
---
