import { sendCustomEvent } from "utils/analytics"
import { buildCsvCollectionAnalyticsParams } from "./collectionParams"

export function trackCsvCollectionDownloadClick({
  category,
  ids,
  labels,
  count,
}) {
  const eventName = `hss_${category}_csv_downloaded`

  sendCustomEvent(
    eventName,
    buildCsvCollectionAnalyticsParams({ category, ids, labels, count })
  )
}
