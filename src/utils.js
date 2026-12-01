export async function fetchData(tabId) {
  return new Promise((resolve) =>
    setTimeout(() => resolve(formByTab[tabId]), 1000)
  );
}