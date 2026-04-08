export default function SpiralBinding() {
    const coils = Array.from({ length: 22 });

    return (
        <div className="flex items-center justify-center gap-[6px] px-4 py-2 bg-gray-100 rounded-t-2xl border-b border-gray-200">
            {coils.map((_, i) => (
                <div
                    key={i}
                    className="w-[14px] h-[18px] rounded-full border-[2.5px] border-gray-400 bg-white shadow-sm"
                    style={{ boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.15), 0 1px 1px rgba(255,255,255,0.8)' }}
                />
            ))}
        </div>
    );
}
