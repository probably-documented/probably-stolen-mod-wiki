---
item_id: 'nc.vitrified_waste'
mod: 'vanilla_chem_ext'
usage:
  - type: 'process'
    text: '由打开的核废料固化而来:桶温到 300°C 以上、桶里有水玻璃(或硅胶)时,每轮把放射性总量的 10%(至少 1 毫升)熔进玻璃,直到放射性清零;清零的那一轮会清空桶内所有液体并变成这只玻璃固化体。'
    source: '据 Barrel.cs:190-227;zh.csv:117(nc_notes_7)'
  - type: 'process'
    text: '变成玻璃固化体后会被移除危险废物标签与液体容器标签,所有交互和每秒结算都清掉,不再算作会致辐射病的开口废料,可以像普通物品一样留着或丢掉。'
    source: '据 Barrel.cs:107-125;Radiation.cs:27-38'
  - type: 'sell'
    text: '基础价 0:卖不出钱,只能当无害废物处理。'
    source: '据 Barrel.cs:122'
sources:
  - source: '核废料后处理'
    detail: '按后处理笔记第 7 步,把打开的核废料倒干、升温到 300°C 以上并注入 50 毫升水玻璃后自动封存成玻璃固化体。(据 zh.csv:117;Barrel.cs:190-227)'
related:
  - 'nc.opened_waste'
  - 'nc.reprocessing_notes'
  - 'nc.pu_ampoule'
notes: '价格 0,无品类,占地 3x4;不再是液体容器,也不再触发每日辐射病结算。(据 Barrel.cs:113-124)'
---
