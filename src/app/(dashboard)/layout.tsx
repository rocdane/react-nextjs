import Link from "next/link";
import Menu from "@/components/Menu";
import Navbar from "@/components/Navbar";

export default function DashboardLayout({
    children,
    }: Readonly<{
    children: React.ReactNode;
    }>) {
    return (
    <div className="h-screen flex">
        <div className="w-[15%] md:w-[10%] lg:w-[15%] bg-amber-50 p-4">
            <Link href="/admin" className="flex items-center justify-center lg:justify-start gap-2">
                React
                <span className="hidden lg:block">Nextjs</span>
            </Link>
            <Menu />
        </div>
        <div className="w-[85%] md:w-[90%] lg:w-[85%] bg-secondary p-4">
            <Navbar />
            {children}
        </div>
    </div>
    );
}