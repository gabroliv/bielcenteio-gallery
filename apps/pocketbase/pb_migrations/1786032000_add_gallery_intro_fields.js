/// <reference path="../pb_data/types.d.ts" />

migrate(
  (app) => {
    const collection = app.findCollectionByNameOrId("galleries");
    const photos = app.findCollectionByNameOrId("gallery_photos");

    collection.fields.add(new TextField({
      name: "welcome_message",
      max: 600,
    }));
    collection.fields.add(new DateField({
      name: "event_date",
    }));
    collection.fields.add(new RelationField({
      name: "cover",
      maxSelect: 1,
      collectionId: photos.id,
    }));
    collection.fields.add(new BoolField({
      name: "show_intro",
    }));

    app.save(collection);
  },
  (app) => {
    const collection = app.findCollectionByNameOrId("galleries");
    collection.fields.removeByName("welcome_message");
    collection.fields.removeByName("event_date");
    collection.fields.removeByName("cover");
    collection.fields.removeByName("show_intro");
    app.save(collection);
  },
);
