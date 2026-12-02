---
item_id: 'dsc_clinic_flux_blackmarket'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '放进义体加工炉的助熔剂专槽再点锻造：成色按 80% 精良、20% 标准出，成功的这次加工扣掉 1 个；槽位留空就是「不使用助焊剂」，那才是 100% 路边捡的。'
    source: '据 BasicForge.cs:126-137、160-162、188-207、TestMod.cs:7484-7494、7390-7403'
  - type: 'use'
    text: '成色直接决定装上去以后的手术难度与报价：精良和标准都算「困难」档，比军用级低一级、比路边捡的高。'
    source: '据 ClinicPricing.cs:47-54、109-129'
  - type: 'limit'
    text: '同一次锻造只扣 1 个，材料里少这一格就不开炉；它不能反复使用，也不能放到别处加工，只认加工炉的助熔剂槽。'
    source: '据 BasicForge.cs:209-220、346-355、TestMod.cs:7527-7533'
sources:
  - source: '维克托夜间诊所'
    detail: '开展医疗业务后到维克托的夜间诊所购买，500 C 一个，属「耗材补给」档；货架买空后会立刻补回，等同按需供应。(据 ViktorShopCatalog.cs:19、82、TestMod.cs:17244-17249、17420-17426)'
related:
  - 'dsc_clinic_flux_military'
  - 'dsc_clinic_flux_alien'
  - 'dsc_clinic_implant_forge_v2'
  - 'dsc_clinic_mold_hands'
  - 'dsc_clinic_forge_book'
notes: '500 C、占 2×2；纯度 98%，是五档助焊剂里第三档；买来的黑市助焊剂不占违禁品标记，但用军用级助焊剂锻出的成品会进违禁品（据 BasicForge.cs:126-137、227-246、ViktorShopCatalog.cs:82）。'
---
