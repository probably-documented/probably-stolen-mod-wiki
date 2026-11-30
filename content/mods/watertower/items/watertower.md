---
item_id: 'watertower'
mod: 'watertower'
usage:
  - type: 'order'
    text: '第 15 天起博士到店摆发明家货架时才有机会上架一台；名下水塔数达到上限（默认 1，可调 1-5）就不再上架。买下当场补所有权并登记进塔表，补不上等下一轮刷新再试'
    source: '据 JacksonSell.cs:35-45,79,93-124;WaterTowerConfig.cs:153,181-191,236'
  - type: 'use'
    text: '摆进店里就能用：窗口上方是 16×18 工作区，下方是锁死的蓄水箱槽、取水槽、便签和 3 个过滤器槽。工作区只放已拥有的东西，以及带 MACHINE 或容器标签、或被贴上集水/净化/供电标签的机器'
    source: '据 WaterTowerWindow.cs:37-60,222-245,1606-1614;WaterTowerConfig.cs:21-23,87-99,101-105'
  - type: 'process'
    text: '每晚结算时，工作区里没放储水容器的集水器各产一次水、直接倒进塔里那只 600 L 箱，倒一次就过一遍 3 个滤芯槽；没放容器的净水器再把箱里的水净化一遍。默认 IMBA=0 走原版共享空气、按全场运行中的集水器台数折算，切到 IMBA=1 则每台按全额产'
    source: '据 NightSettlement.cs:657-719,1123-1140,1221-1307,1349-1389;WaterTowerConfig.cs:157-167,225'
  - type: 'drag-target'
    text: '把已拥有、带液体容器标签的容器拖到塔身上等于放进塔；打开「水瓶优先接水而非放入」（FILL_FIRST=1）后改成先从箱里给容器灌水，容器留在原处'
    source: '据 TowerDragPour.cs:112-190,275-330;WaterTowerConfig.cs:169-179,231'
  - type: 'limit'
    text: '塔只收水不产水也不发电：工作区里一台集水器都没有，就一晚都不补产；一圈最多按 64 台机器算，且每轮结算有 3 秒节流，重复触发结算也不会把同一晚算两遍'
    source: '据 NightSettlement.cs:70,100-110,664-668;WaterTowerConfig.cs:113'
sources:
  - source: '博士柜台（发明家货架）'
    detail: '第 15 天起才会摆上；目标价 1000，实际写入的价值按难度里的发明家加价率折算成 1000×100/(100+inventorMarkup)，难度数据读不到时按 1000 记。(据 JacksonSell.cs:35-79;WaterTowerWindow.cs:152-171;WaterTowerConfig.cs:121,153)'
related:
  - 'watertower_tank'
  - 'watertower_plus'
  - 'watertower_plus_tank'
notes: '占 3×4 格，物品类型 MACHINE，带 TOWER_FAMILY_TAG 与 SYSTEM_TAG；建塔时自带 3 个过滤器槽和 1 只 600 L 蓄水箱，物品说明随水量刷成「蓄水箱：X L / Y L」。(据 WaterTowerWindow.cs:121-126,138,1618-1629;WaterTowerConfig.cs:15,17-19,101,261-266)'
---
