// 由 scripts/fetch-railway-data.mjs 生成（2027-01-02）——请勿手改，重跑脚本更新
export const meta = {
  "generatedAt": "2027-01-02",
  "line": "全国路网（京沪高铁精确坐标，其余城市级近似）",
  "dataDate": "2027-01-02",
  "complete": true,
  "counts": {
    "stations": 3792,
    "trains": 13696,
    "services": 17514
  },
  "coverage": {
    "catalogTrainNo": 13798,
    "catalogServices": 17635,
    "emuServices": 15198,
    "convServices": 2437,
    "capturedTrains": 13696,
    "capturedServices": 17514
  },
  "disclaimer": "非官方实时数据，仅供参考；时刻以 12306 为准，不得作为行程决策依据",
  "sources": {
    "telecode": "12306 station_name.js（实测抓取）",
    "coord": "京沪23站精确整理；其余城市级坐标+站名哈希微偏移（公开地理信息整理）",
    "timetable": "12306 queryTrainInfo 抓取（2027-01-02 发车日，免 cookie，全量模式）",
    "delay": "演示值（离线兜底；在线模式为 12306 zwdch 实测）"
  },
  "delayAsOf": null
}
