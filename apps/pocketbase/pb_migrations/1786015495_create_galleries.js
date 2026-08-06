/// <reference path="../pb_data/types.d.ts" />

migrate(
  (app) => {
    const users = app.findCollectionByNameOrId("users");

    // galleries collection
    const galleries = new Collection({
      type: "base",
      name: "galleries",
      listRule: "@request.auth.id != '' && @request.auth.id = owner",
      viewRule: "",
      createRule: "@request.auth.id != ''",
      updateRule: "@request.auth.id != '' && @request.auth.id = owner",
      deleteRule: "@request.auth.id != '' && @request.auth.id = owner",
      fields: [
        { name: "client_name", type: "text", required: true, max: 200 },
        { name: "description", type: "text", max: 1000 },
        {
          name: "owner",
          type: "relation",
          required: true,
          maxSelect: 1,
          collectionId: users.id,
          cascadeDelete: true,
        },
        { name: "created", type: "autodate", onCreate: true, onUpdate: false },
        { name: "updated", type: "autodate", onCreate: true, onUpdate: true },
      ],
    });
    app.save(galleries);

    // gallery_photos collection
    const photos = new Collection({
      type: "base",
      name: "gallery_photos",
      listRule: "",
      viewRule: "",
      createRule: "@request.auth.id != ''",
      updateRule: "@request.auth.id != ''",
      deleteRule: "@request.auth.id != ''",
      fields: [
        {
          name: "gallery",
          type: "relation",
          required: true,
          maxSelect: 1,
          collectionId: galleries.id,
          cascadeDelete: true,
        },
        {
          name: "photo",
          type: "file",
          required: true,
          maxSelect: 1,
          maxSize: 52428800,
          mimeTypes: ["image/jpeg", "image/png", "image/webp", "image/tiff"],
        },
        { name: "caption", type: "text", max: 500 },
        { name: "created", type: "autodate", onCreate: true, onUpdate: false },
      ],
    });
    app.save(photos);
  },
  (app) => {
    try {
      app.delete(app.findCollectionByNameOrId("gallery_photos"));
    } catch (_) {}
    try {
      app.delete(app.findCollectionByNameOrId("galleries"));
    } catch (_) {}
  },
);
