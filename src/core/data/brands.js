const brands = [
  {
    id: Math.floor(Math.random() * 99999) + 1,
    name: "Emma Smith",
    models: [
      {
        years: [{ year: "2015" }, { year: "2030" }],
        name: "Model Name",
      },
      {
        years: [{ year: "2504" }, { year: "2700" }],
        name: "Model Name 2",
      },
      {
        years: [{ year: "2504" }, { year: "2700" }],
        name: "Model Name 3",
      },
    ],
    date: new Date().toISOString().split("T")[0],
  },
];

export default brands;
