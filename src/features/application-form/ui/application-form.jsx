import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { applicationStatuses, statusLabels } from "../../../shared/types/application";
import { Button } from "../../../shared/ui/button";
import { Input, Select, Textarea } from "../../../shared/ui/field";
import { applicationFormSchema } from "../model/application-form-schema";

export function ApplicationForm({defaultValues, isSubmitting, submitLabel, onSubmit}) {
    const {
        register,
        handleSubmit,
        reset,
        formState: {errors}, 
        } = useForm({
           resolver: zodResolver(applicationFormSchema),
           defaultValues
        })

        useEffect(() =>{
          reset(defaultValues)
        }, [defaultValues, reset]);

        return (
            <form className="form-grid" onSubmit={handleSubmit(onSubmit)}>
            <div className="form-grid__two">
                <Input label="Компанія" error={errors.company?.message} {...register("company")} />
                <Input label="Позиція" error={errors.position?.message} {...register("position")} />
            </div>
            <div className="form-grid__three">
                <Select label="Статус" error={errors.status?.message} {...register("status")}>
                {applicationStatuses.map((status) => (
                    <option key={status} value={status}>
                    {statusLabels[status]}
                    </option>
                ))}
                </Select>
                <Input label="Зарплата" error={errors.salary?.message} {...register("salary")} />
                <Input label="Локація" error={errors.location?.message} {...register("location")} />
            </div>
            <div className="form-grid__two">
                <Input label="Дата відгуку" type="date" error={errors.appliedAt?.message} {...register("appliedAt")} />
                <Input label="Рекрутер / контакт" error={errors.contactName?.message} {...register("contactName")} />
            </div>
            <Textarea
                label="Нотатки"
                rows={6}
                hint="Зафіксуй, що відбулося, що готувати далі та що важливо для цієї ролі."
                error={errors.notes?.message}
                {...register("notes")}
            />
            <div className="form-actions">
                <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Зберігаємо..." : submitLabel}
                </Button>
            </div>
            </form>
        )
}