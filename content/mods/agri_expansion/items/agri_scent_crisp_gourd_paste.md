---
item_id: 'agri_scent_crisp_gourd_paste'
mod: agri_expansion
title: ''
usage:
  - type: 'perfume'
    text: '调香机里的 B 位(油膏)。与另一份油膏同排是 BB 叠加,共有香气相加;与粉末同排是 AB 中和,取差值;第二步的反应类型只看原始形态,所以把它放在第几格会改变整瓶结果'
    source: '据 AgriPerfumeRules.cs:107-127;AgriPerfumeItems.cs:107;AgriPerfumeManualText.cs:48'
  - type: 'perfume'
    text: '香气是青草 2、果实 1。与精华同排时按 BC 融合:对方若带花朵,先触发第 1 组(花朵＋青草→果实);若带木质,则是第 4 组(果实＋木质→花朵),两味各扣同量换成第三种'
    source: '据 AgriPerfumeCatalog.cs:15;AgriPerfumeRules.cs:65-73'
  - type: 'scent-refine'
    text: '润化机精加工每份花 10 mL 碱液,把青草或果实升一级或降一级;若把果实降没了,整份就只剩青草一味,更容易落进只认青草的验收款'
    source: '据 AgriPerfumeProcessor.cs:260;AgriPerfumeRules.cs:242-265'
  - type: 'stack'
    text: '同一件物品要香气档案与精加工状态都一样才能叠放;把果实降到 0 的那份与普通那份档案不同,不能摞在一起'
    source: '据 AgriPerfumeItems.cs:79,105-118'
sources:
  - source: '润化机压制'
    detail: '脆节瓜投进润化机,普通株记 10 点进度,小/大/巨大记 5/20/30,凑满 100 出一份,不耗电;余下的进度留在机器上,下次接着凑（据 AgriPerfumeMachines.cs:226;AgriPerfumeProcessor.cs:260,299;AgriPerfumeRules.cs:102-105）'
related:
  - 'crisp_gourd'
  - 'crisp_gourd_s'
  - 'crisp_gourd_l'
  - 'crisp_gourd_xl'
  - 'agri_scent_crisp_gourd_essence'
  - 'agri_scent_softener'
notes: '价格 30,占 2×2 格,品类材料(据 AgriPerfumeItems.cs:74-77)。脆节瓜只有油膏与精华两态,没有粉末(据 AgriPerfumeCatalog.cs:15-16);它本身是水分足的食物,压成香料等于放弃食用(据数据)。'
---
