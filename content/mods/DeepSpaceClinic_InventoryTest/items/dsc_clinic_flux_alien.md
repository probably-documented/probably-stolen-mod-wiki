---
item_id: 'dsc_clinic_flux_alien'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '放进加工炉助熔剂槽点锻造，任何一件普通义体都固定出军用级，而且这一次不消耗助焊剂：晶体留在槽里可以接着做下一件，纯度按 100% 计。'
    source: '据 BasicForge.cs:150-151、194-197、209-220、TestMod.cs:7651'
  - type: 'use'
    text: '义体金刚的唯一指定助熔剂：原胚槽放荒坂专用原胚、材料凑齐之后，助熔剂槽里不是它就提示「助熔剂槽必须放入外星科技助熔剂」，锻造产出总成加机械臂、机械腿、脊髓核心四件，成色记「未知规格级」。'
    source: '据 TestMod.cs:7644-7651、16490-16498、16508-16563'
  - type: 'limit'
    text: '它救不了材料：锻造仍要原胚和配方材料齐、电池电量够、出货口放得下，任何一项不满足都不扣材料也不扣助焊剂。'
    source: '据 TestMod.cs:6755-6757、6790-6813、7403'
  - type: 'limit'
    text: '50000 C 一个的奢侈品，只有开展医疗业务后才出现在维克托货架；义体金刚还要求荒坂的配方与专用原胚先解锁，光有晶体也开不了工。'
    source: '据 ViktorShopCatalog.cs:84、TestMod.cs:17194-17198、16490-16494'
sources:
  - source: '维克托夜间诊所'
    detail: '维克托夜间诊所货架出售，50000 C 一个，「耗材补给」档；买走后同样会自动补回货架，但单价比其余两档高两个数量级。(据 ViktorShopCatalog.cs:19、84、TestMod.cs:17244-17249)'
related:
  - 'dsc_clinic_flux_military'
  - 'dsc_clinic_flux_blackmarket'
  - 'dsc_clinic_mold_titan'
  - 'dsc_clinic_titan_full'
  - 'dsc_clinic_implant_forge_v2'
notes: '50000 C、占 2×2；纯度 100%，是五档里唯一固定军用级且不消耗的一档；普通义体只是稳定成色，义体金刚才把它当必需品（据 BasicForge.cs:126-137、188-225、TestMod.cs:7651）。'
---
