---
item_id: 'ms_item_033'
mod: 'baishe.metalslug'
usage:
  - type: 'drag-target'
    text: '塞进密码解序器的芯片槽, 输入槽放一张空白门卡再通电; 满是 100 进度, 完成后门卡被吃掉, 输出槽出一颗蓝宝石'
    source: '据 MsCards.cs:15-21, 48 与 原版 MachineDesequencer.cs:96-125, 169-183'
  - type: 'sell'
    text: '卖给只收违禁品的托勒密(基准预算 6000); 火星人什么都说收但出价不高, 成交会按成交价记一条违禁品交易'
    source: '据 MsTradePolicy.cs:160-170, 134-144 与 MsContraband.cs:80-82'
  - type: 'showcase'
    text: '摆进展示柜算违禁品品类; 该品类价值累计到 145 后, 当天有 60% 把来客换成托勒密池里的人(托勒密士兵要黑市声望到 20)'
    source: '据 MsVisits.cs:522-536, 584-628, 677-678'
sources:
  - source: '原版简易武器掉落表'
    detail: 'weapon 类统一挂到 makeshiftWeaponTable, 每件权重 0.8; 勋章也在表内 (据 MsSupply.cs:165-183, 194-211)'
    probability: '权重 0.8'
  - source: 'S.V 大型军备箱'
    detail: '箱子只抽 Loot 为 weapon 或带 MILITARY / BATTERY 标签的件, 勋章满足条件在池内; 装箱按价值加权装满 10×8 (据 MsBoxes.cs:94-101, 375-393)'
    probability: '按价值加权'
related:
  - 'ms_item_032'
  - 'ms_item_017'
  - 'ms_item_019'
  - 'ms_item_014'
notes: '2×2 格, 价格 750; 违禁品 2 级(中级); 不是载具配件, 也没有任何商人会主动上架它 (据 MsItemCatalog.cs:31; MsContraband.cs:80-82; MsTradePolicy.cs:318-329)。'
---
