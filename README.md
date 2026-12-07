mrulist
=======
A most-recently-used list that uses browser localStorage. Load the existing
`mrulist.js` script directly. The `MRUList` constructor and persisted
`<identifier>.MRUList` key are compatible with existing pages.

The optional callback runs after writes in the current window and after
updates to the same list from another tab on the same origin.

Existing pages can load `jquery.mrulist.js` as a regular script tag. Keep
`mrulist.js` beside it. Use `mrulist.js` directly for async or defer loading.

Usage:

```js
var mru = new MRUList('identifier', 5, function(list) {
	// list contains MRU objects, old-to-new
});
```

identifier is used to uniquely identify (per domain/browser) this list.
next is the number of items to remember
finally (optionally) a callback function returning a list of all MRU objects.

Now use mru.add(object) to add any string, number, array or object.

mru.count()			returns the number of object currently in the MRU list.
mru.get(index)		get the item at the specified position (old-to-new).
mru.clear()			clear the MRU list.
mru.all()			get a list of all items, same as the list returned in the callback.
mru.resize(size)	change the size of the MRU list.
