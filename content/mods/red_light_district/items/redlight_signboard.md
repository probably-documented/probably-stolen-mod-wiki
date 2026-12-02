---
item_id: 'redlight_signboard'
mod: red_light_district
title: ''
usage:
  - type: 'double-click'
    text: '双击或右键点击灯牌，打开「红灯区灯牌」行动菜单，里面是踩点、调查、出手三项'
    source: '据 TalentPanel.cs:73-86、107-127，TalentIntelUI.cs:41-85'
  - type: 'placement'
    text: '挂进商店的展示柜后，寻欢客才会开始排期，人才贩子也会每天到店营业；只收在身上、没挂出去时这两条线都不跑'
    source: '据 PatronSystem.cs:373-379，TalentTrafficker.cs:266-272'
  - type: 'unlock'
    text: '未持有时，人才贩子从第 2 天起上门会先把一块灯牌送进背包，送出后红灯区内容才算开启'
    source: '据 TalentTrafficker.cs:268-285、776-782，TalentSignboard.cs:225-271'
sources:
  - source: '人才贩子上门赠送'
    detail: '游戏第 2 天起，未持有灯牌时贩子上门会先送一块；已经拥有则跳过，不会给第二块（据 TalentTrafficker.cs:776-782，TalentSignboard.cs:231-235）'
  - source: '女仆开局自带'
    detail: '选女仆开局时，初始物品清单里就有一块灯牌（据 TalentScenarioMaid.cs:41）'
related:
  - 'rld_talent_intel_unknown'
  - 'rld_talent_intel_investigated'
  - 'redlight_prison_cell'
notes: '标价只有 1（据 TalentSignboard.cs:92-93），但它是红灯区内容的开关：没挂进展示柜，人才贩子不再到店，寻欢客也不排期（据 TalentTrafficker.cs:266-272、PatronSystem.cs:373-379）。'
---
