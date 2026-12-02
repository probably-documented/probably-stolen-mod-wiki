---
item_id: 'tackle_shop_potion_manual'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '选中后激活就翻开 8 页药剂手册：首页按“鱼杂进原版搅拌机出原液、原液进合成器调辅剂、最后定量灌注”的顺序走完整条链路，往后依次讲单效药剂、浓度与药效等级、辅剂速查、双效药剂和复做配方'
    source: '据 TackleShop/ChemicalManualRuntime.cs:183-236,251-279; TackleShop/ChemicalManualView.cs:47-61; TackleShop.assets.chemical_manual.pages.json'
  - type: 'process'
    text: '调药时当速查表用：辅剂按原液体积配比（糖、矿物质、咖啡因、梦帽提取液各 0.5 mL 一组，蛋白质 1 mL，每组完整 A+B 降一级，每项最多四组），药液不稳定时每 10 mL 原液加 5 mL 稳定剂'
    source: '据 TackleShop.assets.chemical_manual.pages.json; Localization/zh.csv:86-95'
  - type: 'craft'
    text: '灌注参数以手册为准：每支固定取 10 mL 药液，消耗 1 支空针管和 1 份电量，剩下的药液留在合成器里等下一批'
    source: '据 TackleShop.assets.chemical_manual.pages.json; Localization/zh.csv:61,74'
sources:
  - source: '威利「药剂设备采购」首包赠品'
    detail: '在威利的电话服务里花 2000 信用点开通药剂设备采购，首次解锁的礼包固定含药剂手册 1 本、原版搅拌机、药剂合成器 1 台和 4 支空针管；赠品交付失败会记成待领，格子够时再发（据 TackleShop/WillyServiceCatalog.cs:18; TackleShop/PotionEquipmentAccessRuntime.cs:23,308-336; TackleShop/ChemicalGiftService.cs:103-158; TackleShop/StoryRuntime.cs:1382）'
  - source: '渔业终端的威利商店'
    detail: '开通药剂设备后，终端把手册归进「使用手册」分类，标价 25 信用点；它属于只保留一份的货品，已经持有时不会重新上架（据 TackleShop/Runtime.cs:98-111; TackleShop/TerminalProductCatalog.cs:57-74,136-143; TackleShop/WillyOwnedStockRuntime.cs:6-18; Fishing.Items.documents.json:58）'
related:
  - 'gf_reagent_synthesizer'
  - 'gf_empty_reagent_injector'
  - 'gf_reagent_custom'
  - 'tackle_shop_processing_manual'
notes: '价格 25，占 2×3 格，类型 DOCUMENT，标签 IMPORTANT_TAG 与 GUIDE_PAPER_TAG；正文里的配比数字是手册页面自带的本地化文案（据 Fishing.Items.documents.json:52-72; Localization/zh.csv:2691-2693）'
---
