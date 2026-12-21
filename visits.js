// Public visitor count from visits.apoorvdarshan.com, shown in the footer.
// Runs only on the deployed site and counts this browser at most once a day;
// if the count can't be loaded, nothing is shown.
(() => {
  const VISITS_URL = "https://visits.apoorvdarshan.com/v1/simon-says";
  const VISIT_DAY_KEY = "simon-says:visit-day";

  function loadVisits(onCount) {
    if (
      location.protocol !== "https:" ||
      /^(localhost|127\.|\[::1\])/.test(location.hostname)
    ) {
      return;
    }
    const today = new Date().toISOString().slice(0, 10);
    let counted;
    try {
      counted = localStorage.getItem(VISIT_DAY_KEY) === today;
    } catch (e) {
      // Storage blocked: only read the count, so this browser can't inflate it.
      counted = true;
    }
    fetch(VISITS_URL, {
      method: counted ? "GET" : "POST",
      headers: { Accept: "application/json" },
    })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (!data || typeof data.visits !== "number" || !(data.visits > 0)) return;
        try {
          localStorage.setItem(VISIT_DAY_KEY, today);
        } catch (e) {
          // Storage blocked: still show the count.
        }
        onCount(data.visits);
      })
      .catch(() => {});
  }

  function formatVisits(n) {
    return (
      new Intl.NumberFormat("en-US").format(n) +
      (n === 1 ? " visitor" : " visitors")
    );
  }

  const visitCount = document.getElementById("visit-count");
  if (!visitCount) return;
  loadVisits((visits) => {
    visitCount.textContent = formatVisits(visits);
    visitCount.hidden = false;
  });
})();
