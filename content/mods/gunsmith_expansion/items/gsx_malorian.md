---
item_id: 'gsx_malorian'
mod: 'gunsmith_expansion'
usage:
  - type: 'use'
    text: '成品手枪：10 毫米口径，基础六项为火力 72、风格 98、可靠性 70、后坐力控制 28、人机工效 48、精度 70，维修 40；开导轨、枪管与 3 个特殊槽，没有弹匣槽和枪托槽，下挂槽被自带的下挂占住、拒收任何下挂件。'
    source: '据 Guns.cs:115、Guns.cs:140-147、Guns.cs:55、Guns.cs:194-197'
  - type: 'limit'
    text: '下挂槽永远装不了东西（BUILT_IN_UNDERBARREL）；抛光套筒这类滑套件的白名单里有它，导轨件也能装。'
    source: '据 Guns.cs:49、Guns.cs:55、Guns.cs:130-133'
  - type: 'process'
    text: '用螺丝刀拆解走通用表：按当前价值每 150 换 1 个枪械零件（1 到 6 个），另加 2 块废金属；它没有专属拆解表。'
    source: '据 Workshop.cs:200-208、Workshop.cs:211-240'
  - type: 'order'
    text: '它的枪械等级算三级：持有它就能满足“拥有三级枪”的进度门槛，三级服务订单与三级资格的判定看这个。'
    source: '据 Progression.cs:522-543、ModGunTierPatch.cs:15-29'
sources:
  - source: '收藏家箱子'
    detail: '箱里的主枪先掷 Malorian：基础 5%，每开一个没出它的箱子 +1%（上限 100%），出了就重置回 5%；没出时 5% 走 Crucible、再 15% 走极光，剩下从 5 把枪的表中抽，表里没有 Malorian。抽中时固定全新状态，并附 2 件稀有配件。（据 Crates.cs:105-115、Crates.cs:348-353、Crates.cs:420-439）'
    probability: '首箱 5%，之后每空一箱 +1%'
  - source: '维克丝的军火铺'
    detail: '收藏家箱子本身是 3 级货，基准价 1800，三级资格到位才挂板；Malorian 只能从这只箱子里开。（据 NightShop.cs:62、NightShop.cs:550-609）'
related:
  - 'gsx_crate_collector'
  - 'gsx_crucible'
  - 'gsx_polished_slide'
  - 'gsx_hand_cannon'
notes: '价格 1600、占 8×4；WEAPON / FIREARM / MIDLINE，违禁 3 级，新建时状态「良好」，厂商 meridian（据 Guns.cs:115、Guns.cs:155-157、Guns.cs:102-104、Guns.cs:209）。价格是全 mod 最高的单件；镀金镶嵌与抛光套筒互斥，同属 gsx_finish 组（据 GunMods.cs:62）。'
---
