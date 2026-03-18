import { logEvent } from "firebase/analytics";
import { analytics } from "./firebase";

export function trackPageView(path: string, title: string) {
  logEvent(analytics, "page_view", { page_path: path, page_title: title });
}

export function trackAppStoreClick(location: "hero" | "cta") {
  logEvent(analytics, "select_content", {
    content_type: "app_store_link",
    item_id: location,
  });
}

export function trackPlayStoreClick(location: "hero" | "cta") {
  logEvent(analytics, "select_content", {
    content_type: "play_store_link",
    item_id: location,
  });
}

export function trackStocksSearch(query: string) {
  logEvent(analytics, "search", { search_term: query });
}

export function trackStocksSort(field: string, direction: string) {
  logEvent(analytics, "select_content", {
    content_type: "stocks_sort",
    item_id: `${field}_${direction}`,
  });
}

export function trackInsightsLoaded(totalPicks: number, stockCount: number) {
  logEvent(analytics, "view_item_list", {
    item_list_name: "insights",
    total_picks: totalPicks,
    stock_count: stockCount,
  });
}

export function trackSupportEmailClick(context: "contact" | "deletion" | "bug_report") {
  logEvent(analytics, "select_content", {
    content_type: "support_email",
    item_id: context,
  });
}
