---
item_id: 'dsc_clinic_hidden_cabinet'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '点开是一口 18×18 的内部仓库，外形只占 1×4 格，店里随手一放就能塞下大量杂物；它走的是原版暗格的隐藏收纳，不是普通货架。'
    source: '据 TestMod.cs:7808-7821、7837-7863、ViktorShopCatalog.cs:13-14'
  - type: 'limit'
    text: '藏得住不等于洗白：从暗柜取出来的违禁品仍然带违禁标记，被查到照算；暗柜自己也不会因为装了东西而变成可售商品或改变成色。'
    source: '据 TestMod.cs:7826、TestItem.cs:119'
  - type: 'order'
    text: '只从维克托的夜间诊所进货，800 C；要先开展医疗业务，维克托才会摆这口柜子。'
    source: '据 ViktorShopCatalog.cs:61、TestMod.cs:15398-15409、17186-17188'
sources:
  - source: '维克托夜间诊所'
    detail: '开展医疗业务后在维克托货架购买，800 C，归「医疗器械」档；买走即补货，可以多买几口分开放。(据 ViktorShopCatalog.cs:19、61、TestMod.cs:17244-17249、17420-17426)'
related:
  - 'dsc_clinic_instrument_case'
  - 'dsc_clinic_physician_license'
  - 'dsc_clinic_immunosuppressant'
  - 'dsc_clinic_scanner_station'
notes: '800 C、外部 1×4、内部 18×18；品类是 MEDICAL 加 STORAGE，带隐藏与系统标签，不能当器械使用；读档后内部网格会被补到至少 18×18（据 TestMod.cs:7811-7826、7848-7862）。'
---
