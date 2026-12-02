---
item_id: 'gf_reagent_synthesizer'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '把装好原液的液体容器放进原液槽，选择取用量、补入辅剂并预览药性；同档继续加浓可能增加副作用，加第二种原液后要重新检查两种药效'
    source: '据 TackleShop/ReagentBatchService.cs:263-380; TackleShop/ReagentLiveService.cs:10-27; TackleShop.assets.chemical_manual.pages.json:182-222'
  - type: 'craft'
    text: '灌装：空针管加电量，每支取 10 mL，一次可排 1–50 支；药液不足、空针管不足或电量不足都会整批拒绝，余液保留可继续灌'
    source: '据 TackleShop/ReagentBatchService.cs:278-360; TackleShop/ReagentSynthesisRuntime.cs:111-116'
  - type: 'learn'
    text: '药效和副作用符合目标后可以把当前配方存进历史配方，之后按历史配方备料复做；复做仍按实际材料结算'
    source: '据 TackleShop.assets.chemical_manual.pages.json:256-290; TackleShop/ReagentFormulaService.cs:62-90; TackleShop/ReagentPreparationService.cs:502-520'
  - type: 'sell'
    text: '基础价值 800，可以当普通机械出售；销毁时会把药剂台的会话一起清掉'
    source: '据 Fishing.Items.reagent.json:2-18; TackleShop.Mod.Items.Lifecycle/DeviceDestructionOperations.cs:43-47,94-99'
sources:
  - source: '药剂设备采购'
    detail: '在威利处花 2000 信用点开通「药剂设备采购」，首包赠药剂手册、原版搅拌机、药剂合成器各 1 和空针管 4 支；之后可继续向威利采购合成器与空针管（据 TackleShop/WillyServiceCatalog.cs:18; TackleShop/PotionEquipmentAccessRuntime.cs:23,327; TackleShop/ChemicalGiftService.cs:127-132）'
  - source: '威利渔具铺与终端'
    detail: '开通后渔具铺补货每次都带 1 台合成器；威利终端把它归进设备分类，非消耗品每天限购 1 件（据 TackleShop/Runtime.cs:98-108; TackleShop/TerminalProductCatalog.cs:61-67; TackleShop/TerminalPurchaseQuota.cs:35-41）'
related:
  - 'gf_reagent_custom'
  - 'gf_empty_reagent_injector'
  - 'tackle_shop_potion_manual'
  - 'gf_processing_station'
notes: '价格 800，占 3×3 格，类型 MACHINE；机器状态存在 GF_REAGENT_MACHINE_V2 标签里，超过 262144 字符会拒绝写入；每支灌装固定取 10 mL 药液并消耗 1 份电量（据 Fishing.Items.reagent.json:2-18; TackleShop/ReagentMachineStore.cs:12-45; TackleShop/ReagentBatchService.cs:278-360）'
---
