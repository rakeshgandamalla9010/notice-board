import { useRouter } from "next/router";
import Layout from "../../../components/Layout";
import NoticeForm from "../../../components/NoticeForm";
import prisma from "../../../lib/prisma";

export default function EditNotice({ notice }) {
  const router = useRouter();

  async function updateNotice(data) {
    const res = await fetch(`/api/notices/${notice.id}`, {
      method: "PUT",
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
      <h1 className="text-3xl font-bold mb-6">Edit Notice</h1>

      <NoticeForm
        initialData={notice}
        onSubmit={updateNotice}
      />
    </Layout>
  );
}

export async function getServerSideProps({ params }) {
  const notice = await prisma.notice.findUnique({
    where: {
      id: Number(params.id),
    },
  });

  if (!notice) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      notice: JSON.parse(JSON.stringify(notice)),
    },
  };
}