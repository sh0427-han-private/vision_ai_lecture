import { dailyCapacity, selectPoint } from './alert-policy.js'

// Carry only the already defined validation point into the monitoring example.
// Do not assume an alert is correct or invent test labels for the new day.
export const exampleThreshold = selectPoint()
export const waferBoxes = {
  // Pixel coordinates on the 240 × 180 schematic crop, not a real wafer or model output.
  target: {x:90,y:57,width:60,height:60},
  prediction: {x:105,y:65,width:62,height:65},
}
export const exampleMonitoring = {
  validation: {
    alerts:exampleThreshold.alerts,
    total:exampleThreshold.tp+exampleThreshold.fn+exampleThreshold.fp+exampleThreshold.tn,
  },
  operation: {alerts:31,total:100},
  capacity:dailyCapacity,
}
