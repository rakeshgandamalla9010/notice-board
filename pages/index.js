import Layout from "../components/Layout";
import NoticeCard from "../components/NoticeCard";
import prisma from "../lib/prisma";

export default function Home({ notices }) {

  async function deleteNotice(id) {

    const ok = window.confirm("Delete this notice?");

    if (!ok) return;

    await fetch(`/api/notices/${id}`, {
      method: "DELETE",
    });

    window.location.reload();
  }

  return (
    <Layout>

      {notices.length === 0 && (
        <div className="text-center text-gray-500 mt-10">
          No notices found.
        </div>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {notices.map((notice) => (
          <NoticeCard
            key={notice.id}
            notice={notice}
            onDelete={deleteNotice}
          />
        ))}

      </div>

    </Layout>
  );
}

export async function getServerSideProps() {

  const notices = await prisma.notice.findMany({
    orderBy: [
      {
        priority: "desc",
      },
      {
        publishDate: "desc",
      },
    ],
  });

  return {
    props: {
      notices: JSON.parse(JSON.stringify(notices)),
    },
  };
}