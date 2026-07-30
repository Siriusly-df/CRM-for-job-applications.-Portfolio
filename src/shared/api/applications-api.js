import { clampPage } from "../lib/format";
import { countStatuses, readApplications, writeApplications } from "./mock-db";

function wait(ms = 350) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

export async function listApplications(filters) {
  await wait();
  const allItems = readApplications();
  const normalizedSearch = filters.search.trim().toLowerCase();
  
  const filtered = allItems.filter((item) => {
    const matchesSearch = 
    normalizedSearch.length === 0 || 
    item.company.toLowerCase().includes(normalizedSearch) ||
    item.position.toLowerCase().includes(normalizedSearch);

    const matchesStatus = filters.status === "Усі" || filters.status === "Все" || item.status === filters.status;

    return matchesSearch && matchesStatus;
  });

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / filters.pageSize))
  const page = clampPage(filters.page, totalPages);
  const start = (page - 1) * filters.pageSize
  const items = filtered.slice(start, start + filters.pageSize);

  return {
    items,
    total,
    totalPages,
    stats: countStatuses(allItems),
  };
}

export async function getApplicationById(id) {
  await wait(150);
  return readApplications().find((item) => item.id === id) ?? null;
} 

export async function createApplication(input) {
  await wait();
  const items = readApplications();
  const nextItem = {...input, id: crypto.randomUUID(),}    
  writeApplications([nextItem, ...items])
  return nextItem;
}

export async function updateApplication (id, input) {
  await wait();
  const items = readApplications();
  const nextItems =  items.map((item) => (item.id === id ? {...input, id} : item));
  writeApplications(nextItems);
  return nextItems.find((item) => item.id === id) ?? null;
}

export async function deleteAplication(id) {
  await wait();
  const items = readApplications();
  const nextItems = items.filter((item) => item.id !== id);

  writeApplications(nextItems);
}