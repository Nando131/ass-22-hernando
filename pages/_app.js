import "@/styles/globals.css";
import "antd/dist/reset.css";

export default function App({ Component, pageProps }) {
  return (
    <>
      <header style={{ background: "#1677ff", padding: "10px 20px" }}>
        <h2 style={{ color: "white", margin: 0 }}>Student & Post Dashboard</h2>
      </header>
      <main>
        <Component {...pageProps} />
      </main>
    </>
  );
}
