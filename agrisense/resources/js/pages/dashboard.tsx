import { Head, Link, usePage } from '@inertiajs/react';

export default function Dashboard({ jumlahSensor, jumlahLaporan, laporanSaya }: any) {
    const { auth } = usePage<any>().props;

    return (
        <>
            <Head title="Dashboard" />
            <h2 className="mb-4 text-xl font-semibold">Halo, {auth.user.name}</h2>

            {auth.role === 'admin' ? (
                <div className="grid gap-4 sm:grid-cols-2">
                    {[['Jumlah sensor', jumlahSensor, '/sensor'], ['Jumlah laporan', jumlahLaporan, '/laporan']].map(([label, n, url]) => (
                        <Link key={label} href={url} className="rounded-xl border-l-4 border-emerald-600 bg-card p-6 shadow-sm">
                            <p className="text-muted-foreground">{label}</p>
                            <p className="text-4xl font-bold">{n}</p>
                        </Link>
                    ))}
                </div>
            ) : (
                <div className="rounded-xl border bg-card p-4">
                    <h3 className="mb-2 font-medium">Laporan saya</h3>
                    {laporanSaya.length === 0 && (
                        <p>Belum ada laporan. <Link href="/laporan" className="underline">Buat laporan</Link></p>
                    )}
                    {laporanSaya.map((l: any) => (
                        <div key={l.id} className="border-t py-2">
                            <p className="font-medium">{l.sensor.nama_sensor}</p>
                            <p className="text-sm text-muted-foreground">{l.deskripsi_laporan}</p>
                        </div>
                    ))}
                </div>
            )}
        </>
    );
}