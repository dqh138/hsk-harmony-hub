import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="relative z-10 min-h-screen">
      <Navbar />
      <main className="container mx-auto flex justify-center px-4 py-16">
        <div className="relative w-full max-w-md rounded-xl border-[3px] border-edge bg-card px-6 pb-8 pt-6 text-center shadow-[0_5px_0_hsl(var(--edge))]">
          <img
            src="/landing/mascot/poses/nanie-confused.webp"
            alt="Nanie đang gãi đầu"
            height={480}
            className="mx-auto h-40 w-auto"
          />
          <h1 className="mt-2 font-display text-4xl font-extrabold text-edge">Lạc đường rồi!</h1>
          <p className="mt-2 text-[15px] text-muted-foreground">
            Không tìm thấy trang <code className="rounded bg-muted px-1.5 py-0.5 text-sm">{location.pathname}</code>.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild>
              <Link to="/">Về trang chủ</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/hoc">Chọn công cụ học</Link>
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default NotFound;
