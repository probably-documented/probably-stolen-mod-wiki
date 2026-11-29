---
item_id: 'ms_sv_large'
mod: 'baishe.metalslug'
usage:
  - type: 'drag-target'
    text: '把蓝宝石拖到箱子上开锁: 大型军备箱挂的是工程师锁(与 S.V 基础物资箱同一把), 开一次消耗一颗; 黄宝石对应的载具箱不认它'
    source: '据 MsBoxes.cs:76-84,158-164; MsItemCatalog.cs:106'
  - type: 'use'
    text: '开锁后是 10×8 的内部; 只装武器、弹药与电池一类的军用品, 装到放不下为止, 1×1 的物件还会再补一轮; 空箱在开锁时会重新装填一次'
    source: '据 MsBoxes.cs:160,241-299,314-444'
  - type: 'sell'
    text: '相川留美按 STORAGE 点名收箱子, 预算 3000; 但商人的出售货单永远不上架它, 想买只能自己开箱'
    source: '据 MsTradePolicy.cs:197-208,359-363'
  - type: 'limit'
    text: '3 级违禁; 被销毁的箱子会从柜台上清掉, 别把它当仓库用; 5×4 是全场最大的容器之一, 柜台没空位时会把周围格位全吃掉'
    source: '据 MsContraband.cs:61-66; MsBrokenCrateStock.cs:52-60,62-120'
sources:
  - source: '小偷的补给箱'
    detail: '原版小偷客人离店时 25% 概率在前柜留一只补给箱, 三只箱子(S.V 基础、大型、S.V.W 载具)等概率抽, 本件占其一; 箱子自带密封与装货, 摆上柜台时已装好 (据 MsSupply.cs:137-155; MsBoxes.cs:241-299)'
    probability: '25% 出箱, 三箱各 1/3'
related:
  - 'ms_item_101'
  - 'ms_item_102'
  - 'ms_item_017'
  - 'ms_item_014'
notes: '5×4 格, 价格 1400; STORAGE|CONTRABAND|MS; 内部 10×8, 锁是 LOCK_ID_ENG(蓝宝石); 违禁等级 3 (据 MsItemCatalog.cs:106; MsBoxes.cs:158-164,542; MsContraband.cs:61-66)。'
---
