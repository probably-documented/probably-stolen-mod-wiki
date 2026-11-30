---
item_id: 'dsc_test_implant_skin'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '默认装在前臂：术前选「前臂」，柳叶刀沿术区中线切开后换固定钉，用 WASD／方向键把护甲块推到金色终点并绕开障碍；固定阶段单独限时 35 秒，不随成色加减，推完再缝合、盖纱布。'
    source: '据 TestMod.cs:12508-12534、16148-16150、16187-16193、SurgerySession.cs:489-494、ImplantPacking.cs:25-119'
  - type: 'process'
    text: '同一件成品也能走《胸腹通用术式》装在胸腹：器械换成拉钩和固定夹，拉钩拖过切口显露植入区，再推护甲块；护甲块数量按难度是 2／3／4 块，场地 6×6、7×7、8×8，障碍柱 1／2／4 根。'
    source: '据 TestMod.cs:15908-15912、16185-16188、InstrumentProfiles.cs:23-26、ImplantPacking.cs:25-119'
  - type: 'limit'
    text: '这件只服务允许皮下护甲的患者（自定义患者与 Adam）；普通患者不会提出皮下护甲需求，术前义体列表里也会跳过这件，开台时仍会再核对一次，不通过就不消耗义体也不结算。'
    source: '据 TestMod.cs:10482-10488、12459-12467、18355-18357、CustomPatients.cs:9-16'
  - type: 'limit'
    text: '成色 4 级起才违禁，3 级不算；患者实付的手术费走皮肤专用档 700／1000／1100／1350／1800 C，按成色 0–4 递增。'
    source: '据 BasicForge.cs:227-246、ClinicPricing.cs:9、76-85'
sources:
  - source: '义体加工炉'
    detail: '皮下护甲原胚 300 C，加废金属×2、杂物×1，助焊剂可选；出货口要 2×2，原胚保留；助焊剂越高级成色越好。(据 ViktorShopCatalog.cs:65、78、BasicForge.cs:43-48、74-77、139-173、TestMod.cs:6737-6801)'
  - source: '诊所测试台'
    detail: '「放入义体样品」会补一件皮下护甲成品；它和大猩猩手臂、螳螂刀等十种成品走同一发放入口。(据 TestMod.cs:19905-19926、20090-20099)'
related:
  - 'dsc_clinic_mold_skin'
  - 'dsc_clinic_manual_skin'
  - 'dsc_clinic_manual_torso'
  - 'dsc_test_supply_fixing'
  - 'dsc_test_supply_deep_anchor'
notes: '标准价 450 C、占 2×2；成品不在维克托货架，卖价按材料成本+50 C 算；护甲推箱的时限固定 35 秒，同台只消耗一件成品（据 ClinicPricing.cs:29-42、56-59、SurgerySession.cs:489-494、ViktorShopCatalog.cs:65、90）。'
---
