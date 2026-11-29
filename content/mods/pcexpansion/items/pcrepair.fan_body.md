---
item_id: 'pcrepair.fan_body'
mod: 'pcexpansion'
usage:
  - type: 'craft'
    text: '在配件工作台当装配底板：先把它放进左侧底板框，再放一个转子模组就成一台风扇整件；机体本身不带档位，成品档位由转子决定。'
    source: '据 ComponentAssembly.cs:87-120、ComponentAssembly.cs:122-141、zh.csv:1679'
  - type: 'process'
    text: '一种机体通吃 T1–T5 风扇：拆解时按实物价格相加，完好机体 20 C 原样计入整件价值（T1 风扇 20 + 30 = 50 C）。'
    source: '据 ComponentRecipes.cs:219-254、ComponentRecipes.cs:426-440、ComponentAssembly.cs:148-151'
  - type: 'process'
    text: '带伤后要 3D打印耗材 ×1 在配件工作台或批量拆修机修回，价值 4 C → 20 C；它自己是从整件拆出的叶子件，不参与 25%／50%／75% 那套判损，判损发生在拆整件的时候。'
    source: '据 PartProcessing.cs:82-93、WorkroomComponentParts.cs:289-330、BatchServiceConversion.cs:164-190、ComponentAssembly.cs:216-335'
  - type: 'sell'
    text: '完好机体只有手机装机佬收，下层装机佬只收整件、连完好子件都不收；破损机体则没人要，先修再卖。'
    source: '据 AssemblerTrading.cs:23-45、AssemblerTrading.cs:265-270、AssemblerCommerceRules.cs:77-88'
sources:
  - source: '机体成型机'
    detail: '按风扇通用机体图纸出件：3D打印耗材 ×1、工作量 4、单批上限 24、基础良率 90%、加工费 0，良率没中直接出破损机体（据 ProductionCatalog.cs:111、ProductionRecipe.cs:84-96、ProductionRuntime.cs:1318-1330、zh.csv:695）。'
    probability: '基础良率 90%'
  - source: '拆解风扇整件'
    detail: '把 T1–T5 风扇整件在配件工作台「拆成部件」或在批量拆修机上拆解，都会得到这件通用机体；完好整件拆出的机体是完好的（据 ComponentAssembly.cs:354-362、BatchServiceConversion.cs:98-162）。'
related:
  - 'pcrepair.fan_body_broken'
  - 'pcrepair.fan_rotor_t1'
  - 'pcrepair.component_fan_t1'
  - 'pcrepair.case_former'
notes: '价值 20 C、占 2×2；MATERIAL／PCREPAIR_COMPUTER_SUPPLIES，机体没有档位标签、也不参与整件档位判定，破损件 4 C（据 WorkroomComponentParts.cs:164-188、ComponentItemDefinitions.cs:331-334、ComponentAssembly.cs:28-35）。'
---
