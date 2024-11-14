const users = [
  {
    id: Math.floor(Math.random() * 99999) + 1,
    firstName: "asdas",
    lastName: "jsafhdds",
    phone: 546464,
    photo:
      "https://www.youtube.com/s/desktop/9d2e520a/img/logos/favicon_144x144.png",
    date: new Date().toISOString().split("T")[0],
    verified: true,
    carYear: "2015",
    carModel: "Nassan",
    points: 50,
    pointsTransaction: 20,
  },
];

export default users;
