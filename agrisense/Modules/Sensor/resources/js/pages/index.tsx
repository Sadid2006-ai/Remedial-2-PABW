import { Head, Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function Index({ sensors, search }: any) {
    const admin = usePage<any>().props.auth.role === 'admin';
    const [q, setQ] = useState(search ?? '');
    const [busy, setBusy] = useState<number | null>(null);

    const cari = (e: React.FormEvent) => {
        e.preventDefault();
        router.get('/sensor', { search: q }, { preserveState: true });
    };

    const hapus = (id: number) => {
        if (!confirm('Hapus sensor ini beserta laporannya?')) return;
        router.delete(`/sensor/${id}`, { onStart: () => setBusy(id), onFinish: () => setBusy(null) });
    };

    return (
        <>
            <Head title="Sensor" />
            <div className="mb-4 flex flex-wrap justify-between gap-2">
                <form onSubmit={cari} className="flex gap-2">
                    <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari sensor..." />
                    <Button type="submit">Cari</Button>
                </form>
                {admin && <Button asChild><Link href="/sensor/create">Tambah sensor</Link></Button>}
            </div>

            <div className="overflow-x-auto rounded-xl border bg-card">
                <table className="w-full text-left text-sm">
                    <thead className="bg-muted">
                        <tr>
                            {['Nama', 'Jenis', 'Lokasi', 'Deskripsi', 'Ambang'].map((h) => <th key={h} className="p-3">{h}</th>)}
                            {admin && <th className="p-3">Aksi</th>}
                        </tr>
                    </thead>
                    <tbody>
                        {sensors.data.map((s: any) => (
                            <tr key={s.id} className="border-t">
                                <td className="p-3">{s.nama_sensor}</td>
                                <td className="p-3">{s.jenis_sensor}</td>
                                <td className="p-3">{s.lokasi_lahan}</td>
                                <td className="p-3">{s.deskripsi ?? '-'}</td>
                                <td className="p-3">{s.ambang_batas ?? '-'}</td>
                                {admin && (
                                    <td className="space-x-3 p-3 whitespace-nowrap">
                                        <Link href={`/sensor/${s.id}/edit`} className="text-emerald-600">Edit</Link>
                                        <button disabled={busy === s.id} onClick={() => hapus(s.id)} className="text-red-600">
                                            {busy === s.id ? 'Menghapus...' : 'Hapus'}
                                        </button>
                                    </td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
                {sensors.data.length === 0 && <p className="p-4">Sensor tidak ditemukan.</p>}
            </div>

            <div className="mt-4 flex items-center justify-between text-sm">
                {sensors.prev_page_url ? <Link href={sensors.prev_page_url}>Sebelumnya</Link> : <span />}
                <span>Halaman {sensors.current_page} dari {sensors.last_page}</span>
                {sensors.next_page_url ? <Link href={sensors.next_page_url}>Berikutnya</Link> : <span />}
            </div>
        </>
    );
}