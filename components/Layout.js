import Head from "next/head";
import Link from "next/link";

export default function Layout({ children }) {
  return (
    <>
      <Head>
        <title>Notice Board</title>
      </Head>

      <div className="min-h-screen bg-gray-100">
        <nav className="bg-blue-600 text-white">
          <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
            <Link href="/" className="font-bold text-xl">
              Notice Board
            </Link>

            <Link
              href="/notice/new"
              className="bg-white text-blue-600 px-4 py-2 rounded font-semibold"
            >
              Add Notice
            </Link>
          </div>
        </nav>

        <main className="max-w-6xl mx-auto p-6">
          {children}
        </main>
      </div>
    </>
  );
}