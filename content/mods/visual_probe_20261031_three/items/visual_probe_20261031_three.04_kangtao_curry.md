---
item_id: 'visual_probe_20261031_three.04_kangtao_curry'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 800, 咖喱酱裹蛋白块与谷物的罐头餐; 非肉类, 品类 FOOD / PROCESSED_FOOD / TREAT, 开罐即食'
    source: '据 ItemCatalog.cs:412-417、ItemCatalog.cs:2070'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 33, 2×2 罐头; 顾客买走按原版 FOOD 流程结算'
    source: '据 ItemCatalog.cs:411-415、ItemCatalog.cs:2058-2063'
  - type: 'order'
    text: '固定货源: 康陶食品(cheng)上门时, 它的货单里会随机带上这件; 到柜台前就能看到具体摆出的几件, 不用等拾荒者随机换货'
    source: '据 NpcStock.cs:11-29、NpcStock.cs:82-96、NpcRuntime.cs:767-800'
sources:
  - source: '康陶食品带货'
    detail: '固定商贩康陶食品每次到访摆 4-6 件货, 其中 1-2 件是原料, 其余从 25 种成品里按权重不重复抽; 这件权重 1, 只有 new_51 被降到 0.25. 两位商贩首次到访从第 2 天起, 之后默认每 7 天一次, 货量可在 mod 选项里调成较少或较多(据 NpcStock.cs:11-29,82-125、NpcRuntime.cs:364-388、NpcOptions.cs:28-30,57-61)'
  - source: '食物商贩换货'
    detail: '除康陶货单外, 食物商贩上门报价时也会把原版单件 FOOD/BREVAGE 换成本包食物; 按配平先补 mod 货、数量追平后随机二选一, 再按 Weight 加权抽(据 VendorSpawning.cs:401-475、BalancePolicy.cs:11-21、NpcOrdinaryPool.cs:10-22)'
    probability: '每件原版食物报价约 50%(mod 与原版数量持平时)'
related:
  - 'visual_probe_20261031_three.15_kangtao_synth_sausage'
  - 'visual_probe_20261031_three.17_kangtao_lychee'
  - 'visual_probe_20261031_three.18_kangtao_matcha'
  - 'visual_probe_20261031_three.kang_tao_mapo_tofu'
  - 'visual_probe_20261031_three.npc_card_cheng'
notes: '价格 33, 占 2×2 格(宽 2 × 高 2), 热量 800, 罐头非肉类(Canned=true, Meat=false), 商贩池权重 10; Chill=false. 它是康陶系列里唯一进康陶食品货单的成品餐, 其余康陶成品靠食物商贩换货(据 ItemCatalog.cs:405-422、NpcStock.cs:11-29).'
---
