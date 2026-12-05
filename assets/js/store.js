/* 收藏、笔记、对比选择、视图偏好
   Safari 在 file:// 下可能禁用 localStorage，因此必须有内存降级。 */

(function (global) {
  var A = global.ART_ATLAS;
  var PREFIX = "artatlas.v1.";
  var memory = {};
  var available = true;

  try {
    var probe = "__artatlas_probe__";
    global.localStorage.setItem(probe, "1");
    global.localStorage.removeItem(probe);
  } catch (e) {
    available = false;
  }

  function read(key, fallback) {
    try {
      var raw = available ? global.localStorage.getItem(PREFIX + key) : memory[key];
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      return parsed === null || parsed === undefined ? fallback : parsed;
    } catch (e) {
      return fallback;
    }
  }

  function write(key, value) {
    var raw = JSON.stringify(value);
    if (available) {
      try {
        global.localStorage.setItem(PREFIX + key, raw);
        return true;
      } catch (e) {
        available = false;
      }
    }
    memory[key] = raw;
    return false;
  }

  var Store = {
    available: available,

    saved: function () {
      var v = read("saved", []);
      return Array.isArray(v) ? v : [];
    },

    isSaved: function (id) {
      return Store.saved().indexOf(id) !== -1;
    },

    toggleSaved: function (id) {
      var list = Store.saved();
      var i = list.indexOf(id);
      if (i === -1) list.unshift(id);
      else list.splice(i, 1);
      write("saved", list);
      return i === -1;
    },

    notes: function () {
      var v = read("notes", {});
      return v && typeof v === "object" && !Array.isArray(v) ? v : {};
    },

    getNote: function (id) {
      return Store.notes()[id] || "";
    },

    setNote: function (id, text) {
      var notes = Store.notes();
      if (text && text.trim()) {
        notes[id] = text;
      } else {
        delete notes[id];
      }
      write("notes", notes);
      return notes;
    },

    compare: function () {
      var v = read("compare", []);
      return Array.isArray(v) ? v : [];
    },

    setCompare: function (ids) {
      var unique = [];
      (ids || []).forEach(function (id) {
        if (id && unique.indexOf(id) === -1 && unique.length < 4) unique.push(id);
      });
      write("compare", unique);
      return unique;
    },

    exportAll: function () {
      return {
        schemaVersion: "1.0",
        app: "art-atlas",
        exportedAt: new Date().toISOString(),
        saved: Store.saved(),
        notes: Store.notes(),
        compare: Store.compare()
      };
    },

    importAll: function (data) {
      if (!data || typeof data !== "object") throw new Error("文件内容不是有效对象");
      var saved = Array.isArray(data.saved) ? data.saved : [];
      var notes = data.notes && typeof data.notes === "object" ? data.notes : {};
      var compare = Array.isArray(data.compare) ? data.compare : [];
      var merged = Store.saved();
      saved.forEach(function (id) {
        if (typeof id === "string" && merged.indexOf(id) === -1) merged.push(id);
      });
      write("saved", merged);
      var mergedNotes = Store.notes();
      Object.keys(notes).forEach(function (id) {
        if (typeof notes[id] === "string" && notes[id].trim()) mergedNotes[id] = notes[id];
      });
      write("notes", mergedNotes);
      write("compare", Store.setCompare(Store.compare().concat(compare)));
      return { saved: merged.length, notes: Object.keys(mergedNotes).length };
    },

    clearAll: function () {
      write("saved", []);
      write("notes", {});
      write("compare", []);
    }
  };

  A.store = Store;
})(window);
