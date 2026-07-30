import { statusLabels } from "../../../shared/types/application";

export function StatusChip({status}) {
   return (
    <span className={`status-chip status-chip--${status.toLowerCase()}`}>
       {statusLabels[status]}
    </span>
   )
}
