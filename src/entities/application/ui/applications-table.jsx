import { Link } from "react-router-dom";
import { formatDate } from "../../../shared/lib/format";
import { StatusChip } from "./status-chip";

export function ApplicationsTable({ items }) {
  if (items.length === 0) {
    return (
      <div className="empty-state">
        <h3>Нічого не знайдено</h3>
        <p>Спробуй змінити фільтри або створити новий запис для демо.</p>
      </div>
    );
  }
  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th>Компанія</th>
            <th>Позиція</th>
            <th>Статус</th>
            <th>Зарплата</th>
            <th>Дата відгуку</th>
            <th>Контакт</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td>
                <div className="table__primary">{item.company}</div>
                <div className="table__secondary">{item.location}</div>
              </td>
              <td>{item.position}</td>
              <td>
                <StatusChip status={item.status} />
              </td>
              <td>{item.salary}</td>
              <td>{formatDate(item.appliedAt)}</td>
              <td>{item.contactName}</td>
              <td className="table__actions">
                <Link
                  className="table__link"
                  to={`/applications/${item.id}/edit`}
                  state={{ application: item }}
                >Редагувати</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}