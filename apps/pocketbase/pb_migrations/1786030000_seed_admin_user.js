/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const email = $os.getenv("ADMIN_EMAIL") || "admin@bielcenteio.com";
  const password = $os.getenv("ADMIN_PASSWORD") || "Admin123!";

  try {
    app.findAuthRecordByEmail("users", email);
    return;
  } catch (_) {}

  const users = app.findCollectionByNameOrId("users");
  const record = new Record(users);
  record.set("email", email);
  record.set("password", password);
  record.set("passwordConfirm", password);
  record.set("verified", true);
  record.set("emailVisibility", true);
  app.save(record);
});
