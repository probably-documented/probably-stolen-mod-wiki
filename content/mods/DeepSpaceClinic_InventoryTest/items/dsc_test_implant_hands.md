---
item_id: 'dsc_test_implant_hands'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '成品义体先进准备区，再在术前选「手掌」并点这件义体；成色直接定难度（0–1 简单、2–3 困难、4–5 专家）。术中柳叶刀沿掌部中线切开，换镊子按住拖过切口显露接口，最后换接线钳进入准星校准。'
    source: '据 TestMod.cs:12459-12485、12508-12534、18380-18405、16149、16175-16177、InstrumentProfiles.cs:31-34'
  - type: 'process'
    text: '校准条件：准星用 WASD 或方向键移动，连续压在目标环内满 0.65 秒算一次采样，要采满 3 次；简单难度目标钉在中心，困难目标缓慢摆动，专家摆得更快、每 2.6 秒还会把准星弹开一次。'
    source: '据 SurgerySession.cs:475-478、BallisticCalibration.cs:12-17、25-46、52-54、82-90'
  - type: 'limit'
    text: '校准时限随成色收紧：简单 45 秒、困难 30 秒、专家 18 秒；没压住目标环就不累计采样，3 次采样完成后自动转入缝合。'
    source: '据 SurgerySession.cs:479-494、16177'
  - type: 'limit'
    text: '患者请求只核对义体种类、部位和左右，不核对成色；开台后这件成品只够一台，手术结束即消耗。库存里没有成品，就不会排到要做弹道协处理器的患者。'
    source: '据 ClinicPatient.cs:54-66、TestMod.cs:3370-3375、3668-3684、10490-10500'
sources:
  - source: '义体加工炉'
    detail: '用 300 C 的弹道协处理器原胚，加导线×2、普通电子元件×1，助焊剂槽可选；装电池点锻造，出货口要留 2×2，原胚保留。(据 BasicForge.cs:43-48、78-81、TestMod.cs:6737-6801、6827-6840、6866)'
  - source: '诊所测试台'
    detail: '点「放入义体样品」会把十件成品义体各补一件进原库存，已有的跳过；只对测试存档有意义。(据 TestMod.cs:19905-19926、20090-20099)'
related:
  - 'dsc_clinic_mold_hands'
  - 'dsc_clinic_manual_hands'
  - 'dsc_test_supply_micro_forceps'
  - 'dsc_test_supply_interface_crimper'
  - 'dsc_test_implant_tendons'
notes: '标准价 400 C、占 2×2；成品不在维克托货架（内部条目在 Build 末尾被删），实际卖价按材料成本+50 C 算；成色 3 级不算违禁，4 级起算（据 ClinicPricing.cs:29-42、56-59、ViktorShopCatalog.cs:67、90、TestMod.cs:8410-8460、BasicForge.cs:227-246）。'
---
