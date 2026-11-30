---
item_id: 'dsc_clinic_immunosuppressant'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '接诊页对已扫描、正在发病的病人点「注射免疫抑制剂」，或者双击这支药；一支能用两次，每次扣 1 点耐久。目标必须是当前就诊的病人，术中不能打，也不能给玩家自己用。'
    source: '据 TestMod.cs:9053-9071、9097-9115、9118-9125'
  - type: 'story'
    text: '只压这一次发病的表现：症状标记清掉，但精神承受余量仍然是 0，病历里的诊断也不会消失；抑制过的病人遣散不扣医疗声望，没抑制就遣散或击毙扣 10 点。'
    source: '据 TestMod.cs:9100、9126-9148、MedicalLedger.cs:276-302'
  - type: 'limit'
    text: '同一场发病只能抑制一次，重复点击不扣药也不生效；耐久归零后报「这支抑制剂已经耗尽」，而且这药不可堆叠，一格只放一支。'
    source: '据 TestMod.cs:9089-9091、9134-9143、MedicalLedger.cs:279-283'
  - type: 'order'
    text: '维克托的处方药，5000 C 一支，得先开展医疗业务才会摆上货架；没有本院植入史的病人发病本来就不扣声望，用不用它要算成本。'
    source: '据 ViktorShopCatalog.cs:80、TestMod.cs:15398-15409、MedicalLedger.cs:287-301'
sources:
  - source: '维克托夜间诊所'
    detail: '开展医疗业务后在维克托货架购买，5000 C，归「医疗器械」档；图标沿用原版粉色注射器，买走即补货。(据 ViktorShopCatalog.cs:19、80、TestMod.cs:9074-9089、17244-17249)'
related:
  - 'dsc_clinic_physician_license'
  - 'dsc_test_supply_scan'
  - 'dsc_clinic_hidden_cabinet'
  - 'dsc_clinic_scanner_station'
notes: '5000 C、占 2×2、耐久 2、禁止堆叠；只在接诊已扫描的发病病人时可用，抑制后病人仍会排进两天后的复诊（据 TestMod.cs:9089-9102、MedicalLedger.cs:303-310）。'
---
