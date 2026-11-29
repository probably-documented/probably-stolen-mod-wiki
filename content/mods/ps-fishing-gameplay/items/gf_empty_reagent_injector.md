---
item_id: 'gf_empty_reagent_injector'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'craft'
    text: '药剂合成器的空针管槽只收它：每支灌 10 mL 药液、耗 1 点电，产出 1 支自定义药剂（10 克）；一次最多排 1–50 支，药液或空针管不够会整批拒绝'
    source: '据 TackleShop/ReagentSynthesisRuntime.cs:148-190,260-330; TackleShop/ReagentBatchService.cs:279-310'
  - type: 'limit'
    text: '本身不是容器也不是成品药剂，拖到合成器以外的地方只能当材料；没灌装前不能喝、不能注射'
    source: '据 Fishing.Items.printer.json:3-15; TackleShop/ReagentSynthesisRuntime.cs:260-275'
  - type: 'sell'
    text: '材料价 10 信用点，一支空针管直接卖掉也值这个价'
    source: '据 Fishing.Items.printer.json:3-15'
sources:
  - source: '药剂设备采购礼包'
    detail: '在威利处付 2000 信用点开通「药剂设备采购」，首次赠药剂手册、原版搅拌机、药剂合成器各 1 与空针管 4 支；之后可继续向威利采购合成器与空针管'
    probability: '首包固定 4 支（据 TackleShop/WillyServiceCatalog.cs:19; TackleShop/PotionEquipmentAccessRuntime.cs:327）'
  - source: '容器打印机打印'
    detail: '渔业打印机面板最下面的「空针管」按钮，每次耗 4 电产 1 件，和空罐共用同一台打印机'
    probability: '每次点击固定 1 件（据 TackleShop/FisheryDeviceRuntime.cs:305-330; TackleShop/FisheryPrinterUI.cs:53-56）'
related:
  - 'gf_reagent_synthesizer'
  - 'gf_reagent_custom'
  - 'gf_fish_powder_machine'
  - 'tackle_shop_potion_manual'
notes: '价格 10，占 4×1 格，类型 MATERIAL；每支灌装固定 10 mL 药液并消耗 1 点电（据 Fishing.Items.printer.json:3-15; TackleShop/ReagentBatchService.cs:279-310）'
---
