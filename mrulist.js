/*
 * MRUList
 *
 * Copyright (c) 2011-2012 Martijn W. van der Lee
 * Licensed under the MIT.
 *
 * Most-recently-used list shared by instances using the same localStorage key.
 */
var MRUList = function (prefix, initialSize, callback) {
    'use strict';

    var storage = window.localStorage;
    var key = prefix + '.MRUList';
    var size = initialSize || 4;
    var state;

    function prune() {
        var excess = state.length - Math.max(0, Math.floor(size));
        if (excess > 0) {
            state.splice(0, excess);
        }
    }

    function load() {
        var json = storage.getItem(key);
        state = json === null ? [] : JSON.parse(json);
        prune();
    }

    function save() {
        prune();

        var json = JSON.stringify(state);
        var previous = storage.getItem(key);
        storage.setItem(key, json);

        // Browsers only send the native storage event to other documents.
        window.dispatchEvent(new StorageEvent(key, {
            key: key,
            oldValue: previous,
            newValue: json,
            storageArea: storage
        }));
    }

    function sync(event) {
        if (event.key === key && event.storageArea === storage) {
            load();
            if (callback) {
                callback(state);
            }
        }
    }

    this.add = function (item) {
        state.push(item);
        save();
    };

    this.count = function () {
        return state.length;
    };

    this.get = function (index) {
        return state[index];
    };

    this.all = function () {
        return state;
    };

    this.clear = function () {
        state = [];
        save();
    };

    this.resize = function (newSize) {
        size = newSize;
        prune();
    };

    load();
    window.addEventListener('storage', sync);
    window.addEventListener(key, sync);
};

if (typeof module === 'object' && module.exports) {
    module.exports = MRUList;
}
