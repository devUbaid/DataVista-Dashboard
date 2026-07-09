import { api } from "@/helpers/axios_helper";
import * as url from "@/helpers/url_helper";
import { buildParams } from "@/lib/utils";

/** Server-side filter options. */
export const getFilterOptions = () => api.get(url.FILTERS);

/** Server-side aggregations for the KPIs + charts (honours filters). */
export const getStats = (apiFilters) =>
  api.get(url.STATS, { params: buildParams(apiFilters) });

/** Paginated filtered records for the data table. */
export const getData = (apiFilters, page = 1, limit = 10) =>
  api.get(url.DATA, { params: buildParams(apiFilters, { page, limit }) });
