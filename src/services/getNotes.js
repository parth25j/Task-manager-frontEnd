export function getUserNotes(url) {
  if (!url) return Promise.reject(new Error("Url is missing !"));
  const data = fetch(url).then((res) => {
    if (!res.ok) throw new Error("There was some err");
    return res.json();
  });
  return data;
}
