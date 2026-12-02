---
item_id: 'dsc_clinic_manual_practice'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '在库存里双击翻开，五页依次讲：挂资格证与右墙绿手套接诊、备料与器械灭菌、清创五步、收徒后买原胚与锻造、医疗声望与麻醉。只有开台前能翻，手术一开始双击就不再响应。'
    source: '据 TestMod.cs:5845-5873、11710-11755、15502-15511'
  - type: 'story'
    text: '见习医师开局自动发一本；走「开展医疗业务」线时，听完维克托的引荐、存档写下 BusinessIntroDay 之后同样补发。发放记在 PracticeGuide 标记上，原库存放不下就等下次空位再放，不会重复。'
    source: '据 TestMod.cs:8583-8606、11681-11709、3275-3292'
  - type: 'limit'
    text: '它是唯一一本 DOCUMENT 品类的手册，图标被换成原版地契（Items/items_misc 的 deed），带 IMPORTANT_TAG；没有材料页，也不能当某台手术的器械清单用。'
    source: '据 TestMod.cs:5850-5862、11671-11679'
sources:
  - source: '见习医师开局'
    detail: '新建角色选「见习医师」，StartInternCareer 发完医疗箱与清创缝合手册后调用 EnsurePracticeGuide，把行医档案单独放进原库存；同一存档只发一次。(据 TestMod.cs:8583-8606、11681-11709)'
  - source: '开展医疗业务'
    detail: '付费开店并听完维克托的介绍后，存档写入 BusinessIntroDay，EnsurePracticeGuide 据此补发；它不进维克托的货架。(据 TestMod.cs:3283、11688-11709)'
related:
  - 'dsc_clinic_physician_license'
  - 'dsc_clinic_manual_wound'
  - 'dsc_clinic_manual_torso'
  - 'dsc_test_supply_scan'
notes: '占 2×2、标价 200；只发不卖，维克托货架目录里没有这一条，手册本身也不消耗（据 TestMod.cs:5864、ViktorShopCatalog.cs:36-90）。'
---
