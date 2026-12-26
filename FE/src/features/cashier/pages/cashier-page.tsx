export default function CashierPage() {
    return (
        <div className="grid min-h-[calc(100svh-4rem)] grid-cols-1 lg:grid-cols-[1fr_380px]">
            <section className="p-6">
                <h2 className="text-xl font-semibold">
                    Danh sách sản phẩm
                </h2>
            </section>

            <aside className="border-t p-6 lg:border-t-0 lg:border-l">
                <h2 className="text-xl font-semibold">
                    Giỏ hàng
                </h2>
            </aside>
        </div>
    );
}