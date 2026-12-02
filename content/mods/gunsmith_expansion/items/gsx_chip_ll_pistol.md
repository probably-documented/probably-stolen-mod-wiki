---
item_id: 'gsx_chip_ll_pistol'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '插进打印机芯片槽：进度 50，消耗 3 卷 3D 打印耗材，直接打出一整把守卫10 非致命手枪；和塑料路线其它芯片一样，不碰金属框架流程。'
    source: '据 Printing.cs:118-125、Printing.cs:236-247'
  - type: 'use'
    text: '守卫10 是非致命枪，打印出来就能用、不需要武器许可证；装致命改装套件后变成真枪并按 I 级枪算。'
    source: '据 zh.csv:557、LessLethal.cs:11-21'
  - type: 'limit'
    text: '基础价 250 的塑料芯片，占 1×1；同一张芯片一次只出一把枪，装精密喷嘴也只提属性与成色，不加产量。'
    source: '据 Printing.cs:121-124、NozzlePatch.cs:25-39'
sources:
  - source: '维克丝的军械库'
    detail: '标的是 0 级货，签不签合同都挂板；基准价 300，是货架上最便宜的整枪芯片。（据 NightShop.cs:142、NightShop.cs:550-609）'
  - source: '退休枪匠'
    detail: '这位顾客谈完后会往柜台上放一枚这型芯片供你收；第 20 天起他还有 40% 概率再带一枚斜握把芯片。（据 Workshop.cs:295-316）'
related:
  - 'gsx_ll_pistol'
  - 'gsx_conversion_kit'
  - 'gsx_chip_pocket_pistol'
  - 'gsx_module_nozzle'
notes: '基础价 250、占 1×1（据 Printing.cs:121、Printing.cs:238）。源码里写的是 SellUntil(…, 0, 2, 300)，但 maxTier 字段只被赋值、货架判定只看 tier，所以它实际从 0 级就常驻，不是到 2 级为止（据 NightShop.cs:142、NightShop.cs:187-196、NightShop.cs:585）。'
---
