/// <reference path="../pb_data/types.d.ts" />

migrate(
  (app) => {
    try { app.delete(app.findCollectionByNameOrId('work_photos')); } catch (_) {}
    try { app.delete(app.findCollectionByNameOrId('work_albums')); } catch (_) {}
    try { app.delete(app.findCollectionByNameOrId('artists')); } catch (_) {}
  },
  (app) => {
    // Irreversible — recreate manually if needed
  },
);
