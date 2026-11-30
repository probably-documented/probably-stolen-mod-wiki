---
item_id: 'ce_phase_speaker'
mod: 'CyberElectronics'
usage:
  - type: 'showcase'
    text: '放进展示柜：店铺吸引力 +10，比旧音箱高一档。音箱组只取最高的一件，和显示器组可以叠加；取出或卖掉后加成立刻撤销。'
    source: '据 CyberElectronics.decompiled.cs:31981-32010、32024-32051'
  - type: 'sell'
    text: '也可以作为电子产品转卖；它同时是上层区货架上的高价外设，买回来不摆展示柜时只占仓库位。'
    source: '据 CyberElectronics.Content.traders.json:32-50、CyberElectronics.decompiled.cs:21978-21983'
sources:
  - source: '上层区电子产品商人'
    detail: '价值 340，落在上层区商人的 301 到 600 区间，组别含 media；这间商人的清单里还有 upperDistrictOnly 标记，只有上层区的供货商能摆相位音箱。每次上门最多摆 6 件，按当日序号轮换，不保证出现；上层区商人在稀有池里权重只有 1，来得比下层区少。 (据 CyberElectronics.Content.traders.json:32-50、CyberElectronics.decompiled.cs:21978-21983、22390-22401、89277-89287)'
related:
  - 'ce_pair_salvage_speakers'
  - 'ce_refurbished_lcd_monitor'
  - 'ce_spectral_display'
notes: '价值 340、占 1×2，品类 ce_electronics；只有展示与转卖用途。音箱组只取最高加成，和旧音箱同时摆在展示柜里只算 +10，多摆不会累加。 (据 catalog.json:258-267、CyberElectronics.decompiled.cs:31993-32010)'
---
