---
item_id: 'gf_reagent_custom'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '由药剂合成器灌装：每支取 10 mL 药液、另耗 1 份电量，产出 1 支重 10 克的自定义药剂；药液或空针管不够时整批拒绝，余液留在药剂台'
    source: '据 TackleShop/ReagentBatchService.cs:263-380; TackleShop/ReagentSynthesisRuntime.cs:111-116'
  - type: 'sell'
    text: '售价按药性重算，不是数据里的 1：SyringeValue = 10 + 60×药效权重×（副作用与稳定性惩罚）×总量比；手册示例为稳定无副作用的单效满支，初级 110、中级 210、高级 310'
    source: '据 TackleShop/ReagentProductService.cs:115-140; TackleShop/ReagentEconomyCore.cs:36-51; TackleShop.assets.chemical_manual.pages.json:223-255'
  - type: 'sell'
    text: '药剂顾客只收成品药剂：必须有药效，纯度是淀粉级或垃圾级的一律拒收，需求等级越高还会拒收割切级和街头级'
    source: '据 TackleShop/PotionCustomerVisitService.cs:63; TackleShop/PotionCustomerMedicalService.cs:5-40'
  - type: 'limit'
    text: '没成形的药剂（药效分低于 20）只值 10 信用点；名字在灌装时按药性自动生成，也可以手动改'
    source: '据 TackleShop/ReagentProductService.cs:31-47,115-140; TackleShop.assets.chemical_manual.pages.json:182-222'
sources:
  - source: '药剂合成器灌装'
    detail: '把装好原液的液体容器放进原液槽，选 10 mL 取用量、补辅剂、预览药性后确认，再用空针管与电量灌装；药剂台会把配方存进历史配方，复做仍要消耗实际材料（据 TackleShop/ReagentBatchService.cs:263-380; TackleShop/ReagentProductService.cs:115-140; TackleShop.assets.chemical_manual.pages.json:256-290）'
related:
  - 'gf_reagent_synthesizer'
  - 'gf_empty_reagent_injector'
  - 'tackle_shop_potion_manual'
  - 'gf_powder_nightmare'
notes: '价格字段 1（基础定义），实际价值按药性重算；占 4×1 格，类型 MEDICAL，成品重 10 克；副作用合计每级扣 5%（最多计 6 级），稳定性 70 以上/60–69/低于 60 分别扣 0/10/25%（与副作用扣减取较重的一项）（据 Fishing.Items.reagent.json:19-35; TackleShop/ReagentEconomyCore.cs:36-60; TackleShop.assets.chemical_manual.pages.json:223-255）'
---
