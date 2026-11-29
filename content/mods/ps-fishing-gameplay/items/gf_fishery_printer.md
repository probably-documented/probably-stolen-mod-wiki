---
item_id: 'gf_fishery_printer'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'craft'
    text: '装上电池后打开面板，四选一打印：小空罐头、大空罐头、蚯蚓培育盒、空针管；每次固定耗 4 电，不消耗任何材料，产物直接落进输出格'
    source: '据 TackleShop/FisheryDeviceRuntime.cs:319-334,354-407; Fishing.Items.printer.json:17-33'
  - type: 'limit'
    text: '电池可用电量不足 4 电时拒绝工作并提示「需要至少4电的电池」；输出格要先腾出位置，打印出来的容器带 GF_FISHERY_PRINTER_OUTPUT，在输出格里不叠放'
    source: '据 TackleShop/FisheryDeviceRuntime.cs:327-333,337-353'
  - type: 'process'
    text: '四件产物各自的去向：空罐进罐装加工，蚯蚓培育盒用于养蚯蚓，空针管用于灌注药剂；打印机本身不参与加工，只负责把原料省掉'
    source: '据 TackleShop/FisheryDeviceRuntime.cs:323,395-401; Fishing.Items.printer.json:2-16'
sources:
  - source: '威利「容器打印」委托赠品'
    detail: '在渔业终端的任务委托里付 300 信用点解锁容器打印，除解锁商店外还直接送 1 台容器打印机和 1 本罐装手册到仓库（据 TackleShop/CanningAccessRuntime.cs:246-300）'
  - source: '渔业终端「威利商店」订购'
    detail: '容器打印解锁后上架，售价 400 信用点，按设备算每周限购 1 件（据 TackleShop/DeviceShopAvailability.cs:22-42; TackleShop/TerminalProductCatalog.cs:115-121; TackleShop/FisheryDeviceRuntime.cs:491-503）'
related:
  - 'gf_empty_can_small'
  - 'gf_empty_can_large'
  - 'gf_worm_culture_box'
  - 'gf_empty_reagent_injector'
  - 'tackle_shop_canning_manual'
notes: '价格 400，占 3×3 格，类型 MACHINE；必须在电池槽放电池，单次 4 电；只认四种产物 id，面板之外不能打印别的东西（据 Fishing.Items.printer.json:17-33; TackleShop/FisheryDeviceRuntime.cs:323-334）'
---
