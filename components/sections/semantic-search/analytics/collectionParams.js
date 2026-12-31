const COLLECTION_ENTITY_KEYS = {
  studies: "study",
  cdes: "cde",
  concepts: "concept",
  variables: "variable",
}

function stringify(value) {
  return JSON.stringify(value)
}

export function buildCollectionAnalyticsParams(collection) {
  const collectionParams = Object.entries(COLLECTION_ENTITY_KEYS).reduce(
    (params, [entityKey, singularEntityKey]) => {
      const entityAnalytics = collection[entityKey]

      return {
        ...params,
        [`collection_${singularEntityKey}_ids`]: stringify(entityAnalytics.ids),
        [`collection_${singularEntityKey}_labels`]: stringify(
          entityAnalytics.labels
        ),
        [`collection_${singularEntityKey}_count`]: entityAnalytics.count,
      }
    },
    {}
  )

  const collectionSnapshot = Object.entries(COLLECTION_ENTITY_KEYS).reduce(
    (snapshot, [entityKey, singularEntityKey]) => ({
      ...snapshot,
      [`${singularEntityKey}_count`]: collection[entityKey].count,
    }),
    {}
  )

  return {
    ...collectionParams,
    collection_snapshot: stringify(collectionSnapshot),
  }
}

export function buildDownloadedCollectionAnalyticsParams(collection) {
  const collectionParams = Object.entries(COLLECTION_ENTITY_KEYS).reduce(
    (params, [entityKey, singularEntityKey]) => {
      const entityAnalytics = collection[entityKey]

      return {
        ...params,
        [`collection_${singularEntityKey}_ids`]: stringify(entityAnalytics.ids),
        [`collection_${singularEntityKey}_labels`]: stringify(
          entityAnalytics.labels
        ),
        [`collection_${singularEntityKey}_count`]: entityAnalytics.count,
      }
    },
    {}
  )

  const collectionSnapshot = Object.entries(COLLECTION_ENTITY_KEYS).reduce(
    (snapshot, [entityKey, singularEntityKey]) => ({
      ...snapshot,
      [`${singularEntityKey}_count`]: collection[entityKey].count,
    }),
    {}
  )

  return {
    ...collectionParams,
    collection_snapshot: stringify(collectionSnapshot),
  }
}

export function buildCsvCollectionAnalyticsParams({
  category,
  ids,
  labels,
  count,
}) {
  const singularCategory = COLLECTION_ENTITY_KEYS[category] || category

  return {
    [`collection_${singularCategory}_count`]: count,
    [`collection_${singularCategory}_ids`]: stringify(ids),
    [`collection_${singularCategory}_labels`]: stringify(labels),
  }
}
