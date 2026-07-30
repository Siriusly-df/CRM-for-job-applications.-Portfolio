import { allStatusLabel, statusLabels } from "../../../shared/types/application";
import { statusOptions } from "../model/filter-options";

export function FiltersBar({search, status, onSearchChange, onStatusChange}) {
   return (
    <div className="filters-bar">
        <div className="filters-bar__search">
            <span className="filters-bar__label">Пошук</span>
            <input 
             className="field__control"
             placeholder="Компанія або позиція"
             value={search}
             onChange={(event) => onSearchChange(event.target.value)}
            />
        </div>

    <div className="filters-bar__status">
        <span className="filters-bar__label">Статус</span>
        <select
          className="field__control"
          value={status}
          onChange={(event) => onStatusChange(event.target.value)}
        >
          {statusOptions.map((option) => (
            <option key={option} value={option}>
              {option === allStatusLabel ? allStatusLabel : statusLabels[option]}
            </option>
          ))}
        </select>
      </div>
    </div>
   )
}