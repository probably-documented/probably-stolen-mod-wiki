---
item_id: 'gsx_ammo_case'
mod: 'gunsmith_expansion'
usage:
  - type: 'drag-target'
    text: '把子弹拖进盒子里：内容是 5×2 共 10 格，只收已拥有、不是容器、也不是另一个弹药盒的 AMMUNITION，子弹可以按口径混装。'
    source: '据 AmmoCase.cs:41、AmmoCase.cs:171-193'
  - type: 'sell'
    text: '装了子弹后盒子本身会被标成 AMMUNITION；盒里只有一种口径时还会带上该口径标签，收弹药的顾客就会连盒带弹一起买走。'
    source: '据 AmmoCase.cs:195-220'
  - type: 'use'
    text: '摆进店里的枪械储物舱也能用：mod 改写了储物舱的收件判定，已拥有的弹药盒可以放进已拥有的储物舱格子里。'
    source: '据 AmmoCase.cs:115-147、AmmoCase.cs:149-169'
  - type: 'limit'
    text: '空盒不带 AMMUNITION 类型，不会被当成子弹卖；混装多种口径时口径标签会被清掉，只剩“是弹药”这一层。'
    source: '据 AmmoCase.cs:195-220'
sources:
  - source: '维克丝军械库'
    detail: '库存等级 0 的货，标价 28，板子上同时挂 3 个（据 NightShop.cs:113-115、NightShop.cs:580-586）。'
related:
  - 'gsx_ammo_case_large'
  - 'gsx_crate_ammo'
  - 'gsx_ammo_22_reload'
  - 'gsx_ammo_10_reload'
notes: '单价 20、盒子本身占 3×2，内容 5×2 共 10 格（据 AmmoCase.cs:13-17、AmmoCase.cs:41）。盒子对子弹的过滤是“已拥有 + AMMUNITION + 非容器 + 非弹药盒”（据 AmmoCase.cs:182）。'
---
