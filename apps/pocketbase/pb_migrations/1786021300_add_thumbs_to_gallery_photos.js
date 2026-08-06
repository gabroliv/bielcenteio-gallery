/// <reference path="../pb_data/types.d.ts" />

migrate(
  (app) => {
    const collection = app.findCollectionByNameOrId("gallery_photos");
    const photoField = collection.fields.getByName("photo");
    // Add pre-configured thumbnail sizes so PocketBase generates smaller versions
    // instead of serving the full-resolution preview WebP for every grid cell.
    photoField.thumbs = ["400x400", "800x0", "1200x0"];
    app.save(collection);
  },
  (app) => {
    const collection = app.findCollectionByNameOrId("gallery_photos");
    const photoField = collection.fields.getByName("photo");
    photoField.thumbs = [];
    app.save(collection);
  },
);
