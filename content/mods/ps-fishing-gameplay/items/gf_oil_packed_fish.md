---
item_id: 'gf_oil_packed_fish'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'craft'
    text: '封装罐头（旧版）的容器配方「油浸鱼肉」：至少 1 条整鱼或鱼片加 1–2 份鱼油，2 个日历日后出成品，成品按投入重量结算且留存 100%；加沙丁鱼每条 +1 品质、+10% 价值，品质 3 以上再 +25% 价值'
    source: '据 TackleShop.assets.fish_processing.json:897-1030'
  - type: 'eat'
    text: '食物，IsCanned=true；Weight 段给每公斤 800 千卡（Food.Calories 另记 100），单件 100–8000 克'
    source: '据 Fishing.Items.food-weight-tools.json:84-106'
  - type: 'process'
    text: '带 GF_CANNED_STORAGE 标签，可以放进罐头货架；货架会把进行中的加工每天提前 1 天，最少隔夜完成'
    source: '据 TackleShop/CannedRackNativeRuntime.cs:10,50-63; TackleShop/CannedRackProcessingRuntime.cs:75-130'
sources:
  - source: '封装罐头（加工容器）'
    detail: '容器 6×4 格、上限 50000 克；腌制类配方都在容器里跑，成品重量跟投入重量走（据 TackleShop.assets.fish_processing.json:203-230,891-1030）'
related:
  - 'gf_fish_oil'
  - 'gf_sardine'
  - 'gf_sealed_can'
  - 'gf_salted_fish'
  - 'gf_canned_goods_rack'
notes: '价格按重量 65 信用点/公斤（100–8000 克约 6.5–520 信用点）；占 2×3 格，类型 FOOD，带 GF_CANNED_STORAGE；油浸配方品质阈值 3、达标 +25% 价值（据 Fishing.Items.food-weight-tools.json:84-106; TackleShop.assets.fish_processing.json:897-1030）'
---
