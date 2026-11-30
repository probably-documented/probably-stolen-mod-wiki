---
item_id: 'dsc_test_implant_tendons'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '腿部义体，术前选「腿部」。柳叶刀沿中线拖开切口后换肌腱钳，点切口或按住拖过去显露连接处；先点左侧公头，再点形状对应的右侧母头，图案转过仍算同一接口。'
    source: '据 TestMod.cs:12508-12534、16148-16150、16168-16170、InstrumentProfiles.cs:27-30'
  - type: 'process'
    text: '每接对一根出现张力条，指针进绿区时按空格或回车校正，不进绿区点了不算；绿区宽度固定为全程 22%，指针往返速度按难度是 0.5／0.8／1.6，接口数量是 3／4／5 根。'
    source: '据 TendonConnection.cs:51-72、97-107、110-125、TestMod.cs:16171-16172'
  - type: 'limit'
    text: '腿部手术时限固定 60 秒，不按简单／困难／专家分档；当前这根没校正完不能连下一根，全部接口接好并校正后才进缝合与包扎。'
    source: '据 SurgerySession.cs:471-474、489-494、683-723、TestMod.cs:16172'
  - type: 'limit'
    text: '成色 4 级起才判违禁，3 级不算；成品只能从加工炉出，维克托货架只卖原胚与手册。'
    source: '据 BasicForge.cs:227-246、ViktorShopCatalog.cs:73、78、90'
sources:
  - source: '义体加工炉'
    detail: '强化肌腱原胚 300 C，加导线×2、打印塑料×1，助焊剂可选；出货口 2×2，锻造后原胚保留，成色按助焊剂与掷骰决定。(据 ViktorShopCatalog.cs:73、78、BasicForge.cs:43-48、82-85、139-173、TestMod.cs:6737-6801)'
  - source: '诊所测试台'
    detail: '测试台「放入义体样品」会补一件强化肌腱成品；只补没有的种类，不消耗材料也不收费。(据 TestMod.cs:19905-19926、20090-20099)'
related:
  - 'dsc_clinic_mold_tendons'
  - 'dsc_clinic_manual_tendons'
  - 'dsc_test_supply_tendon_clamp'
  - 'dsc_test_supply_tension_gauge'
  - 'dsc_test_implant_hands'
notes: '标准价 600 C、占 2×2；成品不在维克托货架，卖价按材料成本+50 C 算；腿部固定 60 秒不分难度（据 ClinicPricing.cs:29-42、56-59、SurgerySession.cs:489-494、ViktorShopCatalog.cs:73、90）。'
---
