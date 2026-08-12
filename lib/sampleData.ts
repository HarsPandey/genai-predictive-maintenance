import { SensorRecord } from "@/types";

export const SAMPLE_SENSOR_DATA: SensorRecord[] = [
  { id: "1", machineId: "M101", airTemp: 298.1, processTemp: 308.6, rotationalSpeed: 1551, torque: 42.8, toolWear: 0, vibration: 1.2, failure: 0 },
  { id: "2", machineId: "M101", airTemp: 298.2, processTemp: 308.7, rotationalSpeed: 1408, torque: 46.3, toolWear: 3, vibration: 1.4, failure: 0 },
  { id: "3", machineId: "M102", airTemp: 298.1, processTemp: 308.5, rotationalSpeed: 1498, torque: 49.4, toolWear: 5, vibration: 1.1, failure: 0 },
  { id: "4", machineId: "M102", airTemp: 298.2, processTemp: 308.6, rotationalSpeed: 1433, torque: 39.5, toolWear: 7, vibration: 2.8, failure: 0 },
  { id: "5", machineId: "M103", airTemp: 298.2, processTemp: 308.7, rotationalSpeed: 1408, torque: 40.0, toolWear: 9, vibration: 1.3, failure: 0 },
  { id: "6", machineId: "M103", airTemp: 298.1, processTemp: 308.6, rotationalSpeed: 1425, torque: 41.9, toolWear: 11, vibration: 1.5, failure: 0 },
  { id: "7", machineId: "M104", airTemp: 298.1, processTemp: 308.6, rotationalSpeed: 1558, torque: 42.4, toolWear: 14, vibration: 1.2, failure: 0 },
  { id: "8", machineId: "M104", airTemp: 298.1, processTemp: 308.6, rotationalSpeed: 1527, torque: 40.2, toolWear: 16, vibration: 1.4, failure: 0 },
  { id: "9", machineId: "M105", airTemp: 298.3, processTemp: 308.7, rotationalSpeed: 1667, torque: 28.6, toolWear: 18, vibration: 1.3, failure: 0 },
  { id: "10", machineId: "M105", airTemp: 298.5, processTemp: 309.0, rotationalSpeed: 1741, torque: 28.0, toolWear: 21, vibration: 1.1, failure: 0 },
  { id: "11", machineId: "M106", airTemp: 304.2, processTemp: 313.4, rotationalSpeed: 1350, torque: 68.2, toolWear: 215, vibration: 8.9, failure: 1, failureType: "Heat Dissipation Failure" },
  { id: "12", machineId: "M106", airTemp: 304.3, processTemp: 313.5, rotationalSpeed: 1342, torque: 72.1, toolWear: 218, vibration: 9.4, failure: 1, failureType: "Power Failure" },
  { id: "13", machineId: "M107", airTemp: 298.4, processTemp: 308.9, rotationalSpeed: 1782, torque: 23.9, toolWear: 25, vibration: 1.2, failure: 0 },
  { id: "14", machineId: "M107", airTemp: 298.6, processTemp: 309.1, rotationalSpeed: 1423, torque: 44.3, toolWear: 29, vibration: 1.6, failure: 0 },
  { id: "15", machineId: "M108", airTemp: 298.6, processTemp: 309.2, rotationalSpeed: 1355, torque: 52.4, toolWear: 33, vibration: 1.4, failure: 0 },
  { id: "16", machineId: "M108", airTemp: 298.6, processTemp: 309.2, rotationalSpeed: 1546, torque: 36.1, toolWear: 35, vibration: 1.3, failure: 0 },
  { id: "17", machineId: "M109", airTemp: 303.8, processTemp: 312.9, rotationalSpeed: 1280, torque: 78.5, toolWear: 198, vibration: 7.2, failure: 1, failureType: "Overstrain Failure" },
  { id: "18", machineId: "M109", airTemp: 303.9, processTemp: 313.0, rotationalSpeed: 1310, torque: 75.0, toolWear: 202, vibration: 7.8, failure: 1, failureType: "Tool Wear Failure" },
  { id: "19", machineId: "M110", airTemp: 298.7, processTemp: 309.3, rotationalSpeed: 1447, torque: 42.1, toolWear: 42, vibration: 1.5, failure: 0 },
  { id: "20", machineId: "M110", airTemp: 298.8, processTemp: 309.4, rotationalSpeed: 1530, torque: 38.9, toolWear: 46, vibration: 1.2, failure: 0 },
  { id: "21", machineId: "M111", airTemp: 298.9, processTemp: 309.5, rotationalSpeed: 1475, torque: 41.5, toolWear: 50, vibration: 1.4, failure: 0 },
  { id: "22", machineId: "M112", airTemp: 302.5, processTemp: 311.8, rotationalSpeed: 1380, torque: 62.0, toolWear: 180, vibration: 5.8, failure: 0 },
  { id: "23", machineId: "M113", airTemp: 299.1, processTemp: 309.8, rotationalSpeed: 1512, torque: 39.4, toolWear: 58, vibration: 1.3, failure: 0 },
  { id: "24", machineId: "M114", airTemp: 304.5, processTemp: 313.8, rotationalSpeed: 1260, torque: 82.0, toolWear: 225, vibration: 10.1, failure: 1, failureType: "Overstrain Failure" },
  { id: "25", machineId: "M115", airTemp: 299.2, processTemp: 310.0, rotationalSpeed: 1490, torque: 43.1, toolWear: 64, vibration: 1.5, failure: 0 }
];
