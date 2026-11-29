---
item_id: 'gf_harpoon'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '捕食者逼近时点「使用鱼叉捕获」开战：极光海域用来捕大白鲨、林冠海域用来捕帝王赤甲蟹；每场固定消耗 1 点耐久，需累计成功应对 10–20 次才能制服，首场目标 20 次，当天失败后若上次已应对超过 10 次，再战目标降 5'
    source: '据 TackleShop/PredatorFightController.cs:40-50,117-155; TackleShop/ExpeditionEquipmentRuntime.cs:672-693; TackleShop/TidalExpeditionRuntime.cs:6787-6800'
  - type: 'use'
    text: '耐久上限 3；在船坞付 1500 信用点修复 1 点，耐久已满或还没拿到鱼叉时不会修'
    source: '据 TackleShop/GhostShipInformationRuntime.cs:38-58; TackleShop/ExpeditionEquipmentRuntime.cs:245-275,606-621'
  - type: 'limit'
    text: '只在没有鱼叉时才能从幽灵船搜到；带回后直接转进出海装备库、不留在鱼舱，也不能当武器用（Types 只有 TOOL）'
    source: '据 TackleShop/GhostShipAccessService.cs:15-28; TackleShop/TidalExpeditionRuntime.cs:8578-8602; Fishing.Items.equipment.json:262-272'
sources:
  - source: '幽灵船搜刮'
    detail: '先付 1000 信用点买当夜有效的幽灵船情报（异动到 80 可发现幽灵船，隔夜失效），在幽灵船里搜出；已有鱼叉或船在铸星时不会再出，单次判定 30%（据 TackleShop/GhostShipInformationRuntime.cs:7-37; TackleShop/GhostShipAccessService.cs:15-38）'
related:
  - 'gf_great_white_shark'
  - 'gf_emperor_red_crab'
  - 'gf_shark_meat'
  - 'gf_shark_fin'
notes: '价格 0，占 1×6 格，类型 TOOL；耐久 0–3，捕获战每场消耗 1 点；无可用鱼叉时捕食者直接攻击，船体 -3、原地休息 1 小时（据 Fishing.Items.equipment.json:262-272; TackleShop/ExpeditionEquipmentRuntime.cs:245-275; TackleShop/PredatorNavigationController.cs:118-131）'
---
