---
item_id: 'be_liunian_ager'
mod: 'brewing_expansion'
usage:
  - type: 'process'
    text: '把已酿好的成品酒放进存放区, 电池放进左侧电池槽, 每个有效夜晚整机扣 24 kJ 基础电, 酒加 1 加 整数部分(质量÷125) 天陈化并带上冰镇; 空仓或无法供电的夜晚不陈化'
    source: '据 LiunianCabinet.cs:421-461,531-546;Localization/zh.csv:411'
  - type: 'use'
    text: '模块区 6×20、存放区 20×20; 右侧面板显示柜内酒酿总价值和当前季节进度, 详细规则写在《流年使用说明》里'
    source: '据 LiunianCabinet.cs:106-141;Localization/zh.csv:263-269,410-411'
  - type: 'process'
    text: '收藏酒也收: 盲盒开出的 12 款收藏酒同样过 CanAgeWine, 只要没打上假酒标签就能像配方酒一样按夜加龄'
    source: '据 FormalCollectorAgeEligibility.cs:8-18;LiunianWineAge.cs:20-43'
  - type: 'limit'
    text: '领到顶级证书后, 把装齐全部 71 款配方酒的流年摆到泥泥的柜台上, 才能换到多年生改造; 少一款都不算装齐, 玉兔衔桂、念何事与 100k 订阅纪念酒不在收集表里'
    source: '据 NiniCellarDelivery.cs:42-45,59-108;Localization/zh.csv:654'
sources:
  - source: '四十七的酿酒商店'
    detail: '夜晚去酿酒商店, 货架上就有一件(坐标 0,3), 基础价 5200; 每次进店补一次货（据 FormalShopLayout.cs:33;FormalShop.cs:283-320）'
related:
  - 'be_large_brewing_barrel'
  - 'be_wine_printer'
  - 'be_xuxu_high_battery'
  - 'be_luofu_dream_wine'
  - 'be_brewing_manual'
notes: '价格 5200, 占 3×3 格; 未装模块时每个有效夜晚 24 kJ, 按整台机器结算, 不按瓶数逐瓶收费; 模块会附带能耗或节能属性。(据 LiunianCabinet.cs:69,71;Localization/zh.csv:411)'
---
