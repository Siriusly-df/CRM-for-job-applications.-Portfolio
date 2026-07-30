import { readStorage, writeStorage } from "../lib/storage";

const APPLICATIONS_KEY = "offerflow.applications";
const SESSION_KEY = "offerflow.session";

const seedApplications = [
  {
    id: "app-1",
    company: "Grammarly",
    position: "Frontend Developer",
    status: "Interview",
    salary: "4 000 USD",
    location: "Київ (Гібрид)",
    appliedAt: "2026-07-02",
    contactName: "Олена Ковальчук",
    notes: "Підготувати кейси з оптимізації продуктивності та знання React Query.",
  },
  {
    id: "app-2",
    company: "Genesis",
    position: "Middle Frontend Engineer",
    status: "Applied",
    salary: "3 200 USD",
    location: "Київ",
    appliedAt: "2026-07-09",
    contactName: "Богдан Шевченко",
    notes: "Сильний акцент на продуктових метриках та A/B тестуванні.",
  },
  {
    id: "app-3",
    company: "MacPaw",
    position: "Frontend Platform Engineer",
    status: "Offer",
    salary: "4 500 USD",
    location: "Віддалено (Україна)",
    appliedAt: "2026-06-25",
    contactName: "Максим Мельник",
    notes: "Оффер отримано. Потрібно обговорити матрицю компетенцій та соцпакет.",
  },
  {
    id: "app-4",
    company: "Preply",
    position: "React Developer",
    status: "Rejected",
    salary: "3 800 USD",
    location: "Барселона / Remote",
    appliedAt: "2026-06-12",
    contactName: "Катерина Бондаренко",
    notes: "Фідбек: покращити навички комунікації з продукт-менеджерами.",
  },
  {
    id: "app-5",
    company: "Ajax Systems",
    position: "UI Engineer",
    status: "Interview",
    salary: "3 000 USD",
    location: "Київ",
    appliedAt: "2026-07-10",
    contactName: "Роман Мороз",
    notes: "Наступний етап — Live Coding (складні форми та стейт-менеджмент).",
  },
  {
    id: "app-6",
    company: "SoftServe",
    position: "Frontend Developer",
    status: "Applied",
    salary: "2 800 USD",
    location: "Львів",
    appliedAt: "2026-07-11",
    contactName: "Анна Кравченко",
    notes: "Дізнатися детальніше про проект та процес релізів.",
  },
  {
    id: "app-7",
    company: "EPAM Systems",
    position: "Product Frontend Engineer",
    status: "Interview",
    salary: "3 500 USD",
    location: "Віддалено (Україна)",
    appliedAt: "2026-07-01",
    contactName: "Марія Ткаченко",
    notes: "Підготувати приклади роботи з accessibility (a11y) та адаптивною версткою.",
  },
  {
    id: "app-8",
    company: "Nova Digital",
    position: "React Engineer",
    status: "Applied",
    salary: "2 500 USD",
    location: "Полтава / Remote",
    appliedAt: "2026-07-08",
    contactName: "Дарина Лисенко",
    notes: "Запитували приклади практичних проектів із дашбордами та великими таблицями.",
  },
];

export function ensureSeedData() {
    const items = readStorage(APPLICATIONS_KEY, [])

    if(items.length === 0) {
      writeStorage(APPLICATIONS_KEY, seedApplications);
    }
}

export function readApplications() {
  ensureSeedData();
  return readStorage(APPLICATIONS_KEY, seedApplications);
}

export function writeApplications(items) {
  writeStorage(APPLICATIONS_KEY, items);
}

export function readSession() {
    return readStorage(SESSION_KEY, null);
}

export function writeSession(user) {
  if (user) {
    writeStorage(SESSION_KEY, user);
    return;
  }

  window.localStorage.removeItem(SESSION_KEY);
}

export function countStatuses(items) {
  const stats = {
    Applied: 0,
    Interview: 0,
    Offer: 0,
    Rejected: 0,
  };

  items.forEach((item) => {
    stats[item.status] += 1;
  });

  return stats;
}