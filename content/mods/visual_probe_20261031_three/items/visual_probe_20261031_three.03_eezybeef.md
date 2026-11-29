---
item_id: 'visual_probe_20261031_three.03_eezybeef'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 800, 非罐头牛肉风味合成肉, 带肉类标记; 品类 FOOD / PROCESSED_FOOD / TREAT, 直接走原版进食流程; 描述里的煎炒只是文案, 本 mod 没有加对应配方'
    source: '据 ItemCatalog.cs:116-121、ItemCatalog.cs:2070'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 39, 3×2 的大块包装, 是本包牛肉类里占地最大的规格; 顾客买走按原版 FOOD 结算'
    source: '据 ItemCatalog.cs:115-119、ItemCatalog.cs:2058-2063'
  - type: 'limit'
    text: '退役: 定义标了 Retired = true, 刷出权重 0, 不进商贩池也不进 F9 调试菜单; 旧存档里的实例仍可正常交易和使用'
    source: '据 ItemCatalog.cs:109、ItemDef.cs:43-53、NpcOrdinaryPool.cs:12、ItemModule.cs:41-50'
sources:
  - source: '旧存档遗留'
    detail: '退役后不再参与任何报价池抽取, 但注册表仍保留 id 与贴图, 所以读档时旧实例继续有效; 新档要靠存档修改等外部手段才拿得到(据 ItemCatalog.cs:2032-2040、ItemDef.cs:43-53)'
related:
  - 'visual_probe_20261031_three.02_eezybeef_classic'
  - 'visual_probe_20261031_three.03_eezybeef_real'
  - 'visual_probe_20261031_three.kang_tao_mapo_tofu'
  - 'visual_probe_20261031_three.15_kangtao_synth_sausage'
notes: '价格 39, 占 3×2 格(宽 3 × 高 2), 热量 800, 非罐头肉类(Canned=false, Meat=true); 字面量 Weight 10, 退役后刷出权重为 0. Chill=false. 已退役(据 ItemCatalog.cs:108-126、ItemDef.cs:43-53).'
---
