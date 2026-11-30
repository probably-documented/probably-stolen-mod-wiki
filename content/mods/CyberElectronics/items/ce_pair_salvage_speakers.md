---
item_id: 'ce_pair_salvage_speakers'
mod: 'CyberElectronics'
usage:
  - type: 'showcase'
    text: '放进展示柜：店铺吸引力 +5。音箱组只取最高的一件，和显示器组可以叠加；取出或卖掉后加成立刻撤销。展示柜里的电子产品还会决定电子回收商来不来、带多少预算。'
    source: '据 CyberElectronics.decompiled.cs:31981-32010、32024-32051'
  - type: 'sell'
    text: '作为二手电子产品转卖：看见电子产品灯牌上门的电子回收商收这类货，来客与预算按展示柜里的电子产品计算；也可以直接卖给上门的顾客。'
    source: '据 CyberElectronics.Content.traders.json:68-77、CyberElectronics.decompiled.cs:21799-21828'
sources:
  - source: '下层区电子产品商人'
    detail: '价值 150，落在下层区商人的 100 到 300 区间，组别含 media；每次上门最多摆 6 件，按当日序号从可售清单轮换，所以不保证每次都带音箱。这个商人是一般客流池的常客（权重 100），上层区商人只在稀有池（权重 1）。 (据 CyberElectronics.Content.traders.json:15-30、CyberElectronics.decompiled.cs:22390-22401、89264-89287)'
related:
  - 'ce_phase_speaker'
  - 'ce_refurbished_lcd_monitor'
  - 'ce_spectral_display'
notes: '价值 150、占 1×2，品类 ce_electronics；只有展示与转卖用途，不能维修或打印。音箱组只取最高加成，所以同一展示柜里再放相位共振音箱只算 +10（相位那件），不是 +15。 (据 catalog.json:188-197、CyberElectronics.decompiled.cs:31993-32010)'
---
