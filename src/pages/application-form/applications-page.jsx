import { QueryClient, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { createApplication, getApplicationById, updateApplication, deleteAplication } from "../../shared/api/applications-api";
import { Card } from "../../shared/ui/card";
import { Button } from "../../shared/ui/button";
import { ApplicationForm } from "../../features/application-form/ui/application-form";

// Дефолтні значення потрібні для режиму створення: форма відкривається порожньою,
// але React Hook Form одразу отримує повний об'єкт із усіма полями.
const defaultValues = {
  company: "",
  position: "",
  status: "Applied",
  salary: "",
  location: "",
  appliedAt: "2026-07-14",
  contactName: "",
  notes: "",
};

// Перетворюємо запис із таблиці/API у формат форми.
function toFormValues(application) {
  return {
    company: application.company,
    position: application.position,
    status: application.status,
    salary: application.salary,
    location: application.location,
    appliedAt: application.appliedAt,
    contactName: application.contactName,
    notes: application.notes,
  };
}

export function ApplicationFormPage({ mode }) {
    const {applicationId} = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const routeApplication = location.state?.application ?? null;

    const applicationQuery = useQuery({
      queryKey: ["application", applicationId],
      queryFn: () => getApplicationById(applicationId ?? ""),
      enabled: mode === "edit" && Boolean(applicationId),
    });

    const createMutation = useMutation({
       mutationFn: createApplication,
       onSuccess: async () => {
          await  queryClient.invalidateQueries({ queryKey: ["applications"]})
          navigate("/applications");
       },
    });

    const updateMutation = useMutation({
       mutationFn: (values) => updateApplication(applicationId ?? "", values),
       onSuccess: async () => {
         await queryClient.invalidateQueries({ queryKey: ["applications"] });
         await queryClient.invalidateQueries({ queryKey: ["application", applicationId] });
         navigate("/applications");
       }
    });

    const deleteMutation = useMutation({
      mutationFn: () => deleteAplication(applicationId),
      onSuccess: async () => {
        await queryClient.invalidateQueries({ queryKey: ["applications"]})
        navigate("/applications")
      },
    })

    const isLoadingExisting = mode === "edit" && applicationQuery.isLoading;
    const resolvedApplication = applicationQuery.data ?? routeApplication ?? null;
    const initialValues = mode === "edit" && resolvedApplication ? toFormValues(resolvedApplication) : defaultValues;
    const isSubmitting = createMutation.isPending || updateMutation.isPending || deleteMutation.isPending;;

    // Один submit-handler обслуговує обидва сценарії: створення та редагування.
    async function handleSubmit(values) {
        if (mode === "edit") {
        await updateMutation.mutateAsync(values);
        return;
        }

        await createMutation.mutateAsync(values);
    }

    async function handleDelete() {
      await deleteMutation.mutateAsync();
    }

    return (
    <Card>
        <div className="section-head">
            <div>
            <h2>{mode === "edit" ? "Редагування відгуку" : "Створення нового відгуку"}</h2>
            </div>
            <Link to="/applications">
                <Button variant="secondary">Назад до списку</Button>
            </Link>
            </div>
            {isLoadingExisting ? <div className="inline-loader">Завантажуємо відгук...</div> : null}
            {mode === "edit" && !isLoadingExisting && !resolvedApplication ? (
                <div className="empty-state">
                <h3>Відгук не знайдено</h3>
                <p>Схоже, запис було видалено або він не встиг завантажитися. Повернись до списку та спробуй знову.</p>
                </div>
            ) : null}
            {!isLoadingExisting && (mode !== "edit" || resolvedApplication) ? (
                <>
                <ApplicationForm
                    defaultValues={initialValues}
                    isSubmitting={isSubmitting}
                    submitLabel={mode === "edit" ? "Зберегти зміни" : "Створити відгук"}
                    onSubmit={handleSubmit}
                />
            <div className="form-footer">
            {mode === "edit" && (
                <Button
                  variant="danger"
                  onClick={handleDelete}
                  disabled={deleteMutation.isPending}
                >
                  {deleteMutation.isPending ? "Видаляємо..." : "Видалити"}
                </Button>
              )}
            </div>
            </>
        ) : null}
     </Card>
    )
}