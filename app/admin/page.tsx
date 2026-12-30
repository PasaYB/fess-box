import { Suspense } from "react";
import { connection } from "next/server";
import { LogOut } from "lucide-react";
import { adminLogoutAction } from "@/app/actions/admin";
import AdminMenfessList, { type AdminMenfess } from "@/app/components/admin/AdminMenfessList";
import DeleteMenfessButton from "@/app/components/admin/DeleteMenfessButton";
import { requireAdmin } from "@/src/lib/admin-auth";
import { prisma } from "@/src/lib/prisma";

const formatDate = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Jakarta",
});

type AdminPageProps = {
  searchParams: Promise<{ deleted?: string; error?: string }>;
};

export default function AdminPage(props: AdminPageProps) {
  return (
    <Suspense fallback={<div className="mx-auto mt-12 h-72 max-w-5xl animate-pulse rounded-3xl bg-gray-100" />}>
      <AdminDashboard searchParams={props.searchParams} />
    </Suspense>
  );
}

async function AdminDashboard({ searchParams }: AdminPageProps) {
  await connection();
  await requireAdmin();
  const params = await searchParams;

  const menfesses = await prisma.menfess.findMany({
    orderBy: { createdAt: "desc" },
  });

  const items: AdminMenfess[] = menfesses.map((menfess) => ({
    id: menfess.id,
    senderName: menfess.senderName,
    content: menfess.content,
    color: menfess.color,
    date: formatDate.format(menfess.createdAt),
    dateTime: menfess.createdAt.toISOString(),
  }));

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 md:px-8 md:py-10">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-gray-500">FessNotes / Admin</p>
        </div>
        <form action={adminLogoutAction}>
          <button type="submit" className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/30">
            <LogOut aria-hidden="true" className="h-4 w-4" /> 
          </button>
        </form>
      </div>

      {params.error && (
        <p role="alert" className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {params.error === "notfound"
            ? "Menfess tidak ditemukan. Mungkin sudah dihapus sebelumnya."
            : "Aksi tidak valid. Muat ulang halaman dan coba lagi."}
        </p>
      )}
      {params.deleted === "1" && <p role="status" className="mt-5 rounded-xl bg-green-50 px-4 py-3 text-sm text-green-700">Menfess deleted successfully.</p>}

      <AdminMenfessList menfesses={items} />
    </div>
  );
}
