import "./style.css";

const app = document.querySelector("#app");
app.innerHTML = `
  <main>
    <h1>Admin Console</h1>
    <p>[dev branch] A dummy Vite app: <code>demo-admin</code></p>
    <dl>
      <dt>Version</dt><dd>${import.meta.env.VITE_APP_VERSION ?? "dev"}</dd>
      <dt>Built</dt><dd>${new Date(__BUILD_TIME__).toUTCString()}</dd>
    </dl>
  </main>
`;
