---
item_id: 'dsc_clinic_flux_military'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '放进加工炉助熔剂槽，配好原胚和材料后点锻造：80% 出军用级、20% 出精良，每次成功加工消耗 1 个。'
    source: '据 BasicForge.cs:126-137、163-165、188-207、TestMod.cs:7651'
  - type: 'use'
    text: '做出军用级成品的这次手术按「专家」难度算，报价也按专家档走；军用级义体和精良档的三种神经义体都会被标成违禁品。'
    source: '据 ClinicPricing.cs:47-54、BasicForge.cs:227-246、TestMod.cs:6832-6835'
  - type: 'limit'
    text: '一次只能扣 1 个，槽里没有它就不开炉；它不会像外星科技助焊剂那样保留，想要稳定出军用级只能反复补货。'
    source: '据 BasicForge.cs:209-220、TestMod.cs:7403、7651'
sources:
  - source: '维克托夜间诊所'
    detail: '维克托夜间诊所货架出售，4000 C 一个，「耗材补给」档；买走即补货，没有每日限购。(据 ViktorShopCatalog.cs:19、83、TestMod.cs:17244-17249、17420-17426)'
related:
  - 'dsc_clinic_flux_blackmarket'
  - 'dsc_clinic_flux_alien'
  - 'dsc_clinic_implant_forge_v2'
  - 'dsc_clinic_mold_neural'
  - 'dsc_clinic_forge_book'
notes: '4000 C、占 2×2；纯度 99%；和黑市级比只是把成色上限从精良抬到军用级，消耗方式一样（据 BasicForge.cs:126-137、ViktorShopCatalog.cs:83）。'
---
