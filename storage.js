const Storage = (() => {
  const key = "englishDailyTrainer";
  const defaults = {
    profile: { name: "", goal: "" },
    progress: {},
    history: [],
    weeklyTest: null
  };

  function load() {
    try {
      return { ...defaults, ...JSON.parse(localStorage.getItem(key)) };
    } catch {
      return { ...defaults };
    }
  }

  function save(data) {
    localStorage.setItem(key, JSON.stringify(data));
  }

  function update(mutator) {
    const data = load();
    mutator(data);
    save(data);
    return data;
  }

  function clear() {
    localStorage.removeItem(key);
  }

  return { load, save, update, clear };
})();
