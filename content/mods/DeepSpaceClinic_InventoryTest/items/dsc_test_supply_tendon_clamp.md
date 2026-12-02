---
item_id: 'dsc_test_supply_tendon_clamp'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '强化肌腱和义体金刚的腿部阶段专用第一器械：柳叶刀沿中线切开后，点击切口或按住拖过切口，把肌腱连接处显露出来。'
    source: '据 TestMod.cs:16129-16130、16169、InstrumentProfiles.cs:27-30'
  - type: 'use'
    text: '显露后进入接口配对：先点左侧公头，再点形状对应的右侧母头，图案旋转过也算同一接口；接对后立刻交给张力计校正，配错只算没接上，可以重新选。'
    source: '据 TestMod.cs:16170-16172、TendonConnection.cs:191-238'
  - type: 'use'
    text: '接口数随义体品质变化：低品质 3 对、中品质 4 对、高品质 5 对，义体金刚腿部固定按最高档 5 对；全部接完并校正后才进入缝合。'
    source: '据 TendonConnection.cs:134-171、ClinicPricing.cs:47-54、TestMod.cs:16721'
  - type: 'limit'
    text: '可复用：满耐久 8，每台手术只扣 1 点，中断不扣；每次接触污染 +8，使用前污染达到 25 会记扣分，需消毒盒配灭菌芯清理；耗尽后自动移除。'
    source: '据 TestMod.cs:5803-5826、5989-6009、6036-6039、6100-6125、8198-8206'
sources:
  - source: '维克托夜间诊所'
    detail: '开展医疗业务并完成收徒后才会摆上货架，140 C，归「医疗器械」档；买走约半秒补回。(据 ViktorShopCatalog.cs:51、TestMod.cs:15398-15411、17184-17217、17242-17288)'
  - source: '备料页放入基础试用品'
    detail: '「放入基础试用品」会补齐库存里缺的肌腱钳，逐件要求 2×2 空位，库存放不下就停下。(据 TestMod.cs:19905-19926、20103-20110)'
related:
  - 'dsc_test_supply_tension_gauge'
  - 'dsc_test_supply_basic'
  - 'dsc_test_implant_tendons'
  - 'dsc_clinic_manual_tendons'
notes: '140 C、占 2×2、品类 MEDICAL；耐久 8、每台手术 1 点、可复用并累积污染；缺可用件时开台报「准备区缺少可用器械：肌腱钳」（据 TestMod.cs:5803、11848-11858、19631、ViktorShopCatalog.cs:51）。'
---
