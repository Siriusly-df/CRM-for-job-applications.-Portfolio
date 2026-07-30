import { useQuery } from "@tanstack/react-query";
import { useSearchParams, Link } from "react-router-dom";
import { listApplications } from "../../shared/api/applications-api";
import { allStatusLabel, statusLabels } from "../../shared/types/application";
import { Card } from "../../shared/ui/card";
import { Button } from "../../shared/ui/button";
import { FiltersBar } from "../../features/application-filters/ui/filters-bar";
import { ApplicationsTable } from "../../entities/application/ui/applications-table";

const PAGE_SIZE = 5;

function readFilters(searchParams) {
    return {
      search: searchParams.get("search") ?? "",
      status: searchParams.get("status") ?? allStatusLabel,
      page: Number(searchParams.get("page") ?? "1"),
      pageSize: PAGE_SIZE
    };
}

export function ApplicationsPage() {
    const [ searchParams, setSearchParams ] = useSearchParams();
    const filters = readFilters(searchParams);

    const applicationsQuery = useQuery({
      queryKey: ["applications", filters], 
      queryFn: () => listApplications(filters),
    })

    function patchParams(next) {
      const params = new URLSearchParams(searchParams);

      Object.entries(next).forEach(([key, value]) => {
        if(!value || value === allStatusLabel || value === "1") {
           params.delete(key);
        }else {
          params.set(key, value);
        }
      })
      setSearchParams(params);
    }

    const result = applicationsQuery.data;

    return (
      <div className="page-stack">
        <div className="stats-grid">
          {[
            { label: statusLabels.Applied, value: result?.stats.Applied ?? 0 },
            { label: statusLabels.Interview, value: result?.stats.Interview ?? 0 },
            { label: statusLabels.Offer, value: result?.stats.Offer ?? 0 },
            { label: statusLabels.Rejected, value: result?.stats.Rejected ?? 0 },
          ].map((stat) => (
            <Card key={stat.label} className="stat-card">
              <span>{stat.label}</span>
              <strong>{stat.value}</strong>
            </Card>
          ))}
        </div>

        <Card>
          <div className="section-head">
            <div>
              <h2>Відгуки на вакансії</h2>
            </div>
          <Link to="/applications/new">
            <Button>Додати відгук</Button>
          </Link>
          </div>
        <FiltersBar 
          search={filters.search}
          status={filters.status}
          onSearchChange={(value) => patchParams({ search: value, page: "1" })}
          onStatusChange={(value) => patchParams({ status: value, page: "1" })}
        />

        {applicationsQuery.isLoading ? (
          <div className="inline-loader">Завантажуємо відгуки...</div>
        ) : null}

        {result ? (
          <>
            <ApplicationsTable items={result.items} />
            <div className="table-footer">
              <span>
                Показано {result.items.length} з {result.total} записів
              </span>
              <div className="pagination">
                <Button
                  variant="secondary"
                  disabled={filters.page <= 1}
                  onClick={() => patchParams({ page: String(filters.page - 1) })}
                >Назад</Button>
                <span>
                  Сторінка {filters.page} / {result.totalPages}
                </span>
                <Button
                  variant="secondary"
                  disabled={filters.page >= result.totalPages}
                  onClick={() => patchParams({ page: String(filters.page + 1) })}
                >Вперед</Button>
              </div>
            </div>
          </>
        ) : null}

        </Card>
      </div>
    )
}