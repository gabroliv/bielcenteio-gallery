/// <reference path="../pb_data/types.d.ts" />

migrate(
  (app) => {
    const collection = app.findCollectionByNameOrId('gallery_photos');
    const photoField = collection.fields.getByName('photo');
    photoField.required = false;

    const originalField = collection.fields.getByName('original');
    originalField.thumbs = ['400x400', '800x0', '1200x0'];

    app.save(collection);
  },
  (app) => {
    const collection = app.findCollectionByNameOrId('gallery_photos');
    const photoField = collection.fields.getByName('photo');
    photoField.required = true;

    const originalField = collection.fields.getByName('original');
    originalField.thumbs = [];

    app.save(collection);
  },
);
