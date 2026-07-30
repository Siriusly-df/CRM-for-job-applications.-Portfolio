import { positive, z } from "zod";
import { applicationStatuses } from "../../../shared/types/application";

export const applicationFormSchema = z.object ({
    company: z.string().min(2, "Назва компанії занадто коротка"),
    position: z.string().min(2, "Назва позиції занадто коротка"),
    status: z.enum(applicationStatuses),
    salary: z.string().min(2, "Додай зарплатну вилку"),
    location: z.string().min(2, "Додай локацію"),
    appliedAt: z.string().min(1, "Обери дату відгуку"),
    contactName: z.string().min(2, "Додай ім'я контакту"),
    notes: z.string().min(10, "Додай більш корисну нотатку щодо процесу"),
});