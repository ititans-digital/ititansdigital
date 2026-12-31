const wordList = {
  home: { one: "job", many: "jobs", max: 60, step: 1, start: 6, money: "450" },
  legal: { one: "case", many: "cases", max: 40, step: 1, start: 3, money: "3000" },
  health: { one: "new patient", many: "new patients", max: 100, step: 1, start: 10, money: "600" },
  money: { one: "client", many: "clients", max: 60, step: 1, start: 5, money: "1500" },
  auto: { one: "job", many: "jobs", max: 200, step: 2, start: 20, money: "400" },
  beauty: { one: "booking", many: "bookings", max: 200, step: 5, start: 25, money: "80" },
  wellness: { one: "client", many: "clients", max: 100, step: 1, start: 10, money: "300" },
  learning: { one: "student", many: "students", max: 100, step: 1, start: 8, money: "500" },
  care: { one: "client", many: "clients", max: 100, step: 1, start: 10, money: "300" },
  food: { one: "order", many: "orders", max: 1e3, step: 10, start: 100, money: "35" },
  other: { one: "job", many: "jobs", max: 100, step: 1, start: 8, money: "300" },
};

export const groupWords = (group) => wordList[group] ?? wordList.other;
