---
item_id: 'dsc_test_implant_mantis'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '术前必须把部位选成「肩关节／整臂」，再选左臂、右臂或双臂；开台还会核对库存里的麻醉品真实纯度，低于 90% 直接拒绝。手术电锯按住沿肩关节拖动，把整条手臂切离后才进入接口对接。'
    source: '据 TestMod.cs:18380-18434、ArmReplacementRules.cs:7、27-45、16138-16140'
  - type: 'process'
    text: '把义体接头拖到肩部断面就开始接线：点左侧数字再点右侧符号，三组接好后的总数必须恰好等于目标；接错可点拔线或按退格。题库 10 套都有解，接线完成后等机械臂自动就位，最后用固定钉点肩部接口完成固定。'
    source: '据 TestMod.cs:16141-16146、SurgerySession.cs:496-501、560-600'
  - type: 'limit'
    text: '整臂置换不做缝合和包扎：固定钉这一步完成后直接进结算，流程里没有针线与纱布的环节。全程时限按成色是简单 60 秒、困难 50 秒、专家 40 秒。'
    source: '据 SurgerySession.cs:489-501、1083-1094、TestMod.cs:15608-15615'
  - type: 'limit'
    text: '成色 4 级起才判违禁，3 级不算；难度与报价都按成色走，成品只能从加工炉出，维克托货架只卖原胚和手册。'
    source: '据 BasicForge.cs:227-246、ViktorShopCatalog.cs:72、78、90、ClinicPricing.cs:47-54'
sources:
  - source: '义体加工炉'
    detail: '螳螂刀原胚 1000 C，加金属锭×3、废金属×1，助焊剂可选；出货口 2×2，原胚保留。成色决定是简单、困难还是专家。(据 ViktorShopCatalog.cs:72、78、BasicForge.cs:43-51、94-98、139-173、TestMod.cs:6737-6801)'
  - source: '诊所测试台'
    detail: '「放入义体样品」会给一件螳螂刀成品；测试台只补空缺，不扣材料也不收费。(据 TestMod.cs:19905-19926、20090-20099)'
related:
  - 'dsc_clinic_mold_mantis'
  - 'dsc_clinic_manual_mantis'
  - 'dsc_test_supply_saw'
  - 'dsc_test_supply_fixing'
  - 'dsc_test_implant_gorilla'
notes: '标准价 1100 C、占 2×2；成品不在维克托货架，卖价按材料成本+50 C 算；截肢重建要求真实纯度 90%–100% 的麻醉品，成色 4 级起算违禁（据 ClinicPricing.cs:29-42、56-59、ArmReplacementRules.cs:7、27-45、BasicForge.cs:227-246）。'
---
