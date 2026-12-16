import { dailyCapacity, selectPoint } from './alert-policy.js'

// Carry only the already defined validation point into the monitoring example.
// Do not assume an alert is correct or invent test labels for the new day.
export const exampleThreshold = selectPoint()
export const exampleMonitoring = {
  validation: {
    alerts:exampleThreshold.alerts,
    total:exampleThreshold.tp+exampleThreshold.fn+exampleThreshold.fp+exampleThreshold.tn,
  },
  operation: {alerts:31,total:100},
  capacity:dailyCapacity,
}
