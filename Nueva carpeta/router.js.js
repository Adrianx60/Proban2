function router(route) {
  const app = document.getElementById("app");
  app.innerHTML = "";

  if (route === "/") homePage(app);
  if (route === "/game") gamePage(app);
  if (route === "/result") resultPage(app);
}
