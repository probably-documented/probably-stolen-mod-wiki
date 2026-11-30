---
item_id: 'dsc_clinic_manual_torso'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '胸腹术式的通用读本：材料页列消毒、铺巾、拉钩、固定钉、柳叶刀、缝线、纱布和麻醉品，并把「适配义体」写成皮下护甲；操作页先用拉钩拖过切口显露植入区，再用固定钉把护甲块逐个推到终点并避开障碍，最后缝合、盖纱布。'
    source: '据 TestMod.cs:15892-15919、16184-16193、15626-15650'
  - type: 'drag-target'
    text: '备料时它躺在右侧「持有的手术手册 10×10」架里，是只读副本，拖不走也不进原库存；双击才打开，架子随持有的手册自动刷新。'
    source: '据 TestMod.cs:11054-11106'
  - type: 'limit'
    text: '不在维克托的货架上，只随「领取测试手册与收纳盒」补发；同一按钮会把医疗箱、这本手册和所有尚未持有的义体手术手册一次补齐，已持有的跳过。'
    source: '据 TestMod.cs:20115-20118、5907-5924'
sources:
  - source: '诊所测试台补发'
    detail: '在测试台窗口点「领取测试手册与收纳盒」，ProvisionClinicKit 依次放入医疗箱、胸腹通用术式和九种义体手术手册中缺的那几本；原库存放不下就停在那一件，前面的已经放入。(据 TestMod.cs:5907-5924、20115-20118)'
related:
  - 'dsc_clinic_manual_skin'
  - 'dsc_test_implant_skin'
  - 'dsc_test_supply_deep_retractor'
  - 'dsc_test_supply_deep_anchor'
notes: '占 2×2、标价 200，品类 MEDICAL；只随测试套件发放，维克托货架目录里没有这一条（据 TestMod.cs:5864、ViktorShopCatalog.cs:57-90）。'
---
