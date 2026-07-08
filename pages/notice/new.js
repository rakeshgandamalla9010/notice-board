import { useRouter } from "next/router";
import Layout from "../../components/Layout";
import NoticeForm from "../../components/NoticeForm";

export default function NewNotice() {
  const router = useRouter();

  async function createNotice(data) {
    const res = await fetch("/api/notices", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const err = await res.json();
      alert(err.message);
      return;
    }

    router.push("/");
  }

  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-6">Add Notice</h1>

      <NoticeForm onSubmit={createNotice} />
    </Layout>
  );
}