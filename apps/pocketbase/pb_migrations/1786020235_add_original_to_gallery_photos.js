/// <reference path="../pb_data/types.d.ts" />

migrate(
  (app) => {
    const collection = app.findCollectionByNameOrId("gallery_photos");
    collection.fields.add(new FileField({
      name: "original",
      required: false,
      maxSelect: 1,
      maxSize: 209715200, // 200 MB
      mimeTypes: ["image/jpeg", "image/png", "image/webp", "image/tiff", "image/heic", "image/heif"],
    }));
    app.save(collection);
  },
  (app) => {
    const collection = app.findCollectionByNameOrId("gallery_photos");
    collection.fields.removeByName("original");
    app.save(collection);
  },
);
