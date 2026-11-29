---
item_id: 'visual_probe_20261031_three.15_kangtao_synth_sausage'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 700, 康陶配方的合成香肠, 长条占 3×1; 品类是 FOOD / PROCESSED_FOOD / TREAT, Canned=false 但带肉类标记(Meat=true), 直接吃'
    source: '据 ItemCatalog.cs:326-333、ItemCatalog.cs:2070'
  - type: 'process'
    text: '描述说适合煎烤, 但源码里没有为它注册配方、灶台交互或配料标签, 补丁也只改商贩进货; 想要「煎烤」目前只是文本, 实际入口仍是原版进食'
    source: '据 ItemCatalog.cs:318-338、VendorSpawning.cs:76-99'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 29, 占 3×1 格; 旧存档里存成 3×2 的实例在读档时会被 RestoreThreeCellFootprint 改回 3×1'
    source: '据 ItemCatalog.cs:326、ItemCatalog.cs:2082、ItemCatalog.cs:2128-2144'
sources:
  - source: '食物商贩换货'
    detail: '它不在康陶食品的成品货单里, 只能靠食物商贩换货: 顾客带单件原版 FOOD/BREVAGE 报价时, 补丁先按 mod 与原版件数配平决定是否替换, 再按 Weight 加权抽, 这件 Weight 10(据 NpcStock.cs:11-16、VendorSpawning.cs:401-475、BalancePolicy.cs:11-21、ItemDef.cs:43-53)'
    probability: '每件原版食物报价约 50%(件数持平时)'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / Kang Tao Synthetic Sausage」刷一件; 3×1 的形状在背包里只占一行, 适合试摆柜台边角(据 ItemModule.cs:38-50、ItemModule.cs:78-120)'
related:
  - 'visual_probe_20261031_three.04_kangtao_curry'
  - 'visual_probe_20261031_three.17_kangtao_lychee'
  - 'visual_probe_20261031_three.18_kangtao_matcha'
  - 'visual_probe_20261031_three.13_locust_pepperoni_pizza'
notes: '价格 29, 占 3×1 格(宽 3 × 高 1), 热量 700, 非罐头但带肉类标记(Canned=false, Meat=true), 商贩池权重 10; Chill=false. 名字挂着康陶, 却不在康陶食品的 25 种成品名单里, 那条线只有 04_kangtao_curry 上货; 它也是本批热量最高的一件(据 ItemCatalog.cs:318-338、NpcStock.cs:11-16、ItemDef.cs:43-53).'
---
