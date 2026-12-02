---
item_id: 'pcrepair.material_supply_crate'
mod: 'pcexpansion'
usage:
  - type: 'use'
    text: '双击开箱：箱里只有一种货，按数量逐件放进工作间储存箱，箱体随即消失；同一时间只能处理一个箱，储存箱忙或箱不在货架／房间里时打不开。'
    source: '据 ProductionMaterialCrate.cs:148-200、zh.csv:747-748'
  - type: 'process'
    text: '箱上写着内容与价值：数量 × 单价就是这只箱的价，到柜按整箱成交；开箱本身不再收费，柜台放不下时货先留在订单里等腾位。'
    source: '据 ProductionMaterialCrate.cs:89-112、ProductionSupplyRules.cs:270-297、zh.csv:730-734'
  - type: 'order'
    text: '从机房电脑向「靠谱」材料公司或「群星」科技下单：第 55 天前同渠道一次只能挂一张单，两天后送到；之后改成整篮，一天一单、最多三单未结、每种货上限减半（向上取整）。'
    source: '据 ProductionSupplyRules.cs:61-66、ProductionSupplyRules.cs:83-171、ProductionSupplyRules.cs:181-214、zh.csv:752、zh.csv:759'
  - type: 'limit'
    text: '冷却按渠道算：材料是同一品种到货后 5 天可再订，裸片是两次下单至少隔 4 天；整篮阶段改按公司按天，同一天两家各一单。'
    source: '据 ProductionSupplyRules.cs:116-119、ProductionSupplyRules.cs:143-150、ProductionSupplyRules.cs:174-179、ProductionSupplyRules.cs:245-252'
sources:
  - source: '「靠谱」材料公司'
    detail: '常驻 5 种材料（普通电子元件、线材、打印耗材、金属螺丝、金属锭，单价 12–50 C、单次上限 24–72 件），废金属 10 C ×16 件要等第 55 天才随整篮开卖；下单后第 2 天整箱送到柜台付款（据 ProductionCatalog.cs:19-24、ProductionSupplyRules.cs:174-179、zh.csv:759）。'
  - source: '「群星」科技芯片公司'
    detail: 'GPU 裸片 36 C、SSD 主控裸片 16 C、存储裸片 9 C、无盖 CPU 85–730 C，单次上限 5–40 件；第 6 天起可订，两天后到店、按箱付款，两次下单至少隔 4 天（据 ProductionCatalog.cs:25-32、ProductionSupplyRules.cs:143-150、zh.csv:752）。'
related:
  - 'pcrepair.memory_die'
  - 'pcrepair.gpu_die'
  - 'pcrepair.ssd_controller_die'
  - 'pcrepair.unlidded_cpu_t1'
  - 'pcrepair.chip_packager'
notes: '空箱基价 0 C、占 3×3；封箱后价值 = 箱内数量 × 单价，货种与数量记在 PCREPAIR_MATERIAL_SHIPMENT 标签里；只有 PCREPAIR_COMPUTER_SUPPLIES 一个品类（据 ProductionMaterialCrate.cs:72-90、ProductionMaterialCrate.cs:89-112、ItemSprites.cs:259-261）。'
---
