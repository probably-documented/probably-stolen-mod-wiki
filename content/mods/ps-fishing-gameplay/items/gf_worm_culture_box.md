---
item_id: 'gf_worm_culture_box'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '打开后是 18×16 的饲养格和 8×6 的产出格；只能放入蚯蚓、鱼杂和鱼肉，夜间按鱼肉与鱼杂的热量给蚯蚓供食，有食物时每条每晚耗 10 千卡，所有蚯蚓每晚长一岁，饱食的夜晚长一阶，两阶成年、12 天老死'
    source: '据 TackleShop.Mod.Items.Worms/WormHouseView.cs:54-68; TackleShop.Mod.Items.Worms/WormHouseSession.cs:84,115-123; TackleShop.Mod.Items.Worms/WormHouseOperations.cs:144-262; TackleShop.Logic.Items/WormLifeRules.cs:8-14,36-60'
  - type: 'process'
    text: '成年蚯蚓和超出保留数量的幼蚯蚓会在夜里被收进产出格，合成一件蚯蚓糊饲料，热量与售价按被收走的蚯蚓累加；成年、幼年保留数分别可调 0–12 与 0–24，默认不限量、不自动收'
    source: '据 TackleShop.Mod.Items.Worms/WormHouseOperations.cs:285-328; TackleShop.Mod.Items.Worms/WormHouseStateStore.cs:9-29; TackleShop.Mod.Items.Worms/WormHouseView.cs:94-115'
  - type: 'craft'
    text: '面板上的两种饲料按钮会消耗 1 条成年蚯蚓和 5000 点储备热量，产出一份 5000 千卡的工业鱼饲料或工业肉饲料，直接放进商栈货架'
    source: '据 TackleShop.Mod.Items.Worms/WormHouseOperations.cs:354-409'
  - type: 'limit'
    text: '成年蚯蚓每两条会在夜里生 2–4 条幼蚯蚓，每条幼蚯蚓再扣 125 千卡；饲养格放不下时暂停孵化，状态栏会提示空间不足'
    source: '据 TackleShop.Mod.Items.Worms/WormHouseOperations.cs:214-257,330-352'
sources:
  - source: '渔场打印机'
    detail: '在渔场打印机里花 4 点电池电量打印，不需要其它材料；输出格必须是空的（据 TackleShop/FisheryPrinterUI.cs:49-52; TackleShop/FisheryDeviceRuntime.cs:319-354）'
  - source: '解锁渔场访问的赠礼'
    detail: '花 650 信用点买下渔场访问后，赠礼清单会加上一个蚯蚓培育盒，和蚯蚓一起逐件送达（据 TackleShop/FisheryAccessRuntime.cs:25,152-159,225-240,292-303）'
related:
  - 'gf_worm'
  - 'gf_worm_mash'
  - 'gf_industrial_meat_feed'
  - 'gf_fishery_printer'
notes: '价格 10，占 3×2 格，类型 HOUSEHOLD_GOOD；内部饲养格 18×16、产出格 8×6；产出格只接受蚯蚓糊饲料、工业肉饲料和工业鱼饲料（据 Fishing.Items.worm.json:26-40; TackleShop.Mod.Items.Worms/WormHouseView.cs:54-68; TackleShop.Mod.Items.Worms/WormHouseSession.cs:115-123）'
---
