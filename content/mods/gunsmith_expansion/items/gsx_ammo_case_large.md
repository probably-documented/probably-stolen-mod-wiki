---
item_id: 'gsx_ammo_case_large'
mod: 'gunsmith_expansion'
usage:
  - type: 'drag-target'
    text: '把子弹拖进箱子：内容是 8×4 共 32 格，只收已拥有、不是容器、也不是弹药盒的 AMMUNITION，可以按口径混装。'
    source: '据 AmmoCase.cs:42、AmmoCase.cs:171-193'
  - type: 'sell'
    text: '装了子弹后箱子本身会被标成 AMMUNITION；箱里只有一种口径时带上该口径标签，收弹药的顾客就连箱带弹一起买走。'
    source: '据 AmmoCase.cs:195-220'
  - type: 'use'
    text: '摆进店里的枪械储物舱也能用：已拥有的弹药箱可以放进已拥有的储物舱格子，储物舱的收件过滤不会把它挡在外面。'
    source: '据 AmmoCase.cs:115-147、AmmoCase.cs:149-169'
  - type: 'limit'
    text: '空箱不带 AMMUNITION 类型；混装多种口径时口径标签会被清掉，只剩“是弹药”这一层。'
    source: '据 AmmoCase.cs:195-220'
sources:
  - source: '维克丝军械库'
    detail: '库存等级 0 的货，标价 84，板子上同时挂 2 个（据 NightShop.cs:116-117、NightShop.cs:580-586）。'
related:
  - 'gsx_ammo_case'
  - 'gsx_crate_ammo'
  - 'gsx_ammo_12'
  - 'gsx_ammo_45'
notes: '单价 60、箱子本身占 5×4，内容 8×4 共 32 格（据 AmmoCase.cs:19-25、AmmoCase.cs:42）。与弹药盒共用同一套收件过滤和口径标签逻辑（据 AmmoCase.cs:45-52、AmmoCase.cs:182）。'
---
