---
item_id: 'dsc_test_supply_deep_anchor'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '胸腹术式的固定器械：拉钩拖过切口显露植入区后换固定夹，用 WASD／方向键把每块护甲推到对应终点，并绕开场地里的障碍柱；推箱阶段单独限时 35 秒，完成后才缝合、盖纱布。'
    source: '据 TestMod.cs:16185-16188、InstrumentProfiles.cs:23-26、SurgerySession.cs:489-494、ImplantPacking.cs:25-119'
  - type: 'limit'
    text: '只在「胸腹」部位顶替固定钉；前臂、手掌、腿部、脊柱仍走固定钉。换到其它部位时固定夹不会被自动选中，那一步仍要用该部位器械表里的器械。'
    source: '据 InstrumentProfiles.cs:5-37、TestMod.cs:16187-16188、18395-18402'
  - type: 'limit'
    text: '耐久 8 点、每台手术扣 1 点，用后自动移除；每台积 8 点污染，污染 25 起会在术后评估扣分。清洗靠器械消毒盒，只清污染不回耐久。'
    source: '据 TestMod.cs:5803、5987-6008、6109-6122、8190-8204、8240-8330'
  - type: 'order'
    text: '维克托夜间诊所 160 C，属「医疗器械」档；不在收徒前的基础白名单里，要先答应做维克托的助理才会上架。'
    source: '据 ViktorShopCatalog.cs:55、19、TestMod.cs:15398-15408、17242-17289'
sources:
  - source: '维克托夜间诊所'
    detail: '标价 160 C；收徒后按需补货，和拉钩、神经接线笔等同属器械档，不像碘伏那样成批消耗。(据 ViktorShopCatalog.cs:55、19、TestMod.cs:17242-17289)'
  - source: '诊所测试台'
    detail: '「放入基础试用品」会把包括固定夹在内的 20 种器械各补一件进原库存；测试存档可以直接拿。(据 TestMod.cs:19905-19926、20090-20099)'
related:
  - 'dsc_clinic_manual_torso'
  - 'dsc_test_implant_skin'
  - 'dsc_test_supply_deep_retractor'
  - 'dsc_test_supply_fixing'
  - 'dsc_test_supply_closure'
notes: '160 C、占 2×2、耐久 8；胸腹通用术式还要额外备一件皮下护甲成品当适配义体，术区器械是拉钩加固定夹（据 TestMod.cs:15908-15912、16185-16188、ViktorShopCatalog.cs:55）。'
---
