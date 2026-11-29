---
item_id: 'gsx_gun_rack'
mod: 'gunsmith_expansion'
usage:
  - type: 'drag-target'
    text: '把枪拖进柜里：4 个槽位各收一把，只认已拥有、能卖给顾客的自卫枪械（IsSelfDefenceGun），服务订单里的枪（IsServiceGun）收不进去；装进去的枪会按槽位画在柜面上。'
    source: '据 GunsmithExpansion/GunRack.cs:32-47、GunsmithExpansion/GunRack.cs:73-88'
  - type: 'sell'
    text: '任一槽位有枪时，柜子自己会挂上 WEAPON 类型，卖柜子等于连里面的枪一起卖；清空后 WEAPON 类型又被摘掉。'
    source: '据 GunsmithExpansion/GunRack.cs:90-100'
  - type: 'sell'
    text: '柜子挂在售卖区时，柜里的枪会逐件套上许可证标记（PermitMarkup.Watch），按展示销售同样的规则处理证件。'
    source: '据 GunsmithExpansion/GunRack.cs:67-70、GunsmithExpansion/PermitMarkup.cs:7-51'
sources:
  - source: '维克丝军械库'
    detail: '库存等级 0 的货，不需要合同，标价 170；固定清单，条件满足的每晚都挂 1 个（据 NightShop.cs:111、NightShop.cs:550-609）。'
related:
  - 'gsx_ammo_case'
  - 'gsx_carbine'
  - 'gsx_five_seven'
  - 'gsx_crate_weapon'
notes: '价值 120、占 4×4；只挂 CONTAINER_TAG 与容器提示，不算武器；厂商登记为 spacer（据 GunRack.cs:47-54、GunRack.cs:12-16）。'
---
