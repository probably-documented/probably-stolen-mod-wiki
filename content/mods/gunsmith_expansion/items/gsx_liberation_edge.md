---
item_id: 'gsx_liberation_edge'
mod: 'gunsmith_expansion'
usage:
  - type: 'use'
    text: '成品是 WEAPON + MELEE_WEAPON 的武士刀：价值 240、违禁 3 级；登记时额外调用 HusbandryHelper.InitBladeItem，按刀类近战武器处理，文案写刀身刻有第九旗锻造厂印记。'
    source: '据 GunsmithExpansion/SammWeapons.cs:37-47、GunsmithExpansion/SammWeapons.cs:60-66、Localization/zh.csv:1021-1023'
  - type: 'order'
    text: '革命军小组的求购单“第九旗的刀”收 1 把解放之刃：阵营 FACTION_REVOLUTION，期限 7 天，报酬 500 信用点，声望奖励为 0。'
    source: '据 GunsmithExpansion/SammWeapons.cs:176-191、Localization/zh.csv:1024-1025'
  - type: 'story'
    text: '这张单不是刀一出现就挂出：突袭者成功把刀放进直接出售货表后，若记录为 0 且当前没有同 id 求购单，就把触发日设为当天 +2；到期后开门时，还须已解锁市场委托与“革命军市场委托”（REV_REQUEST）才会激活。'
    source: '据 GunsmithExpansion/SammWeapons.cs:134-156、GunsmithExpansion/SammWeapons.cs:158-198、Localization/zh.csv:943'
  - type: 'limit'
    text: '市场委托或“革命军市场委托”未解锁时不会发单；已存在同 id 求购单时不会重复排期，激活成功后清空触发日。'
    source: '据 GunsmithExpansion/SammWeapons.cs:138-155、GunsmithExpansion/SammWeapons.cs:191-197'
sources:
  - source: '革命军突袭者（revRaider）'
    detail: '手册写明拥有“突袭所得”后革命军突袭者有时会带来一把；源码在突袭者对话末尾挂 OfferEdge，15% 概率把 1 把解放之刃放进直接出售货表，成功上货还会按上面的规则排革命军求购单。（据 GunsmithExpansion/SammWeapons.cs:80-101、GunsmithExpansion/SammWeapons.cs:111-117、GunsmithExpansion/SammWeapons.cs:134-147、Localization/zh.csv:942）'
    probability: '每次突袭者上门 15%（据 GunsmithExpansion/SammWeapons.cs:113）'
related:
  - 'gsx_pipe_gun'
  - 'gsx_faction_letter'
  - 'gsx_gunsmith_guide'
notes: '价格 240、占 11×1；WEAPON / MELEE_WEAPON，违禁 3 级，维克丝货架和打印芯片都没有它，手册把它与土制管枪放在同一页（据 GunsmithExpansion/SammWeapons.cs:37-66、GunsmithExpansion/NightShop.cs:47-205、GunsmithExpansion/Guide.cs:226-231、Localization/zh.csv:1021-1023）。'
---
