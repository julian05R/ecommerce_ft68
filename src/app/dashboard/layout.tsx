import { Link } from "lucide-react"

export default function DashboardLayout ({
    children,
}: {
    children: React.ReactNode   
}) {
    return (
        <section>
            <div>
                <Link href="/dashboard">Perfil</Link>
                <Link href="/dashboard/orders">Pedidos</Link>
            </div>
            {children}
        </section>
    )       
}
