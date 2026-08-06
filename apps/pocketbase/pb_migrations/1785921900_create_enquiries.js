/// <reference path="../database-types.d.ts" />

migrate(
  (app) => {
    const c = new Collection({
      name: 'enquiries',
      type: 'base',
      listRule: null,
      viewRule: null,
      createRule: '',
      updateRule: null,
      deleteRule: null,
      fields: [
        { name: 'name', type: 'text', required: true, max: 200 },
        { name: 'email', type: 'email', required: true },
        { name: 'message', type: 'text', required: true, max: 5000 },
        { name: 'created', type: 'autodate', onCreate: true, onUpdate: false },
      ],
    });
    app.save(c);
  },
  (app) => {
    try {
      app.delete(app.findCollectionByNameOrId('enquiries'));
    } catch (e) {
      // already removed
    }
  }
);
