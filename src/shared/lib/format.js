export function formatDate(data) {
   return new Intl.DateTimeFormat ("uk-UA", {
     month: "short",
     day: "numeric",
     year: "numeric",
   }).format(new Date(data))
}

export function clampPage(page, totalPage) {
   if(totalPage <= 0) {
    return 1;
   }
   return Math.min(Math.max(page, 1), totalPage);
}

