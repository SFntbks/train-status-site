// 由 scripts/fetch-railway-data.mjs 生成（2027-01-01）——请勿手改，重跑脚本更新
export const meta = {
  "generatedAt": "2027-01-01",
  "line": "全国路网（京沪高铁精确坐标，其余城市级近似）",
  "dataDate": "2027-01-01",
  "complete": true,
  "counts": {
    "stations": 3793,
    "trains": 14431,
    "services": 18369
  },
  "coverage": {
    "catalogTrainNo": 14649,
    "catalogServices": 18618,
    "emuServices": 16113,
    "convServices": 2505,
    "capturedTrains": 14431,
    "capturedServices": 18369
  },
  "disclaimer": "非官方实时数据，仅供参考；时刻以 12306 为准，不得作为行程决策依据",
  "sources": {
    "telecode": "12306 station_name.js（实测抓取）",
    "coord": "京沪23站精确整理；其余城市级坐标+站名哈希微偏移（公开地理信息整理）",
    "timetable": "12306 queryTrainInfo 抓取（2027-01-01 发车日，免 cookie，全量模式）",
    "delay": "演示值（离线兜底；在线模式为 12306 zwdch 实测）"
  },
  "delayAsOf": null
}
